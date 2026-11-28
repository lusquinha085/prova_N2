import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "./lib/prisma";
import { authMiddleware, AuthRequest } from "./middlewares/auth";

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "garagem_jwt_secret_2026";

// 1. Cadastro de Usuário (Pública)
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ error: "Nome, e-mail e senha são obrigatórios." });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "A senha deve ter no mínimo 6 caracteres." });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "Este e-mail já está cadastrado." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
      select: { id: true, name: true, email: true, createdAt: true },
    });

    return res.status(201).json(user);
  } catch {
    return res.status(500).json({ error: "Erro interno ao cadastrar usuário." });
  }
});

// 2. Login (Pública)
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "E-mail e senha são obrigatórios." });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: "Credenciais inválidas." });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: "Credenciais inválidas." });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(200).json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch {
    return res.status(500).json({ error: "Erro interno ao realizar login." });
  }
});

// 3. Vitrine Pública - Lista carros à venda (Pública)
app.get("/cars/public", async (_req, res) => {
  try {
    const cars = await prisma.car.findMany({
      where: { forSale: true },
      include: {
        owner: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json(cars);
  } catch {
    return res.status(500).json({ error: "Erro ao buscar vitrine de carros." });
  }
});

// 4. Listar carros da garagem do usuário logado (Protegida)
app.get("/cars", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const cars = await prisma.car.findMany({
      where: { ownerId: req.userId },
      orderBy: { createdAt: "desc" },
    });

    return res.status(200).json(cars);
  } catch {
    return res.status(500).json({ error: "Erro ao carregar sua garagem." });
  }
});

// 5. Cadastrar novo carro na garagem (Protegida)
app.post("/cars", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { brand, model, year, price, forSale } = req.body;

    if (!brand || !model || year === undefined || price === undefined) {
      return res
        .status(400)
        .json({ error: "Marca, modelo, ano e preço são obrigatórios." });
    }

    const car = await prisma.car.create({
      data: {
        brand,
        model,
        year: Number(year),
        price: Number(price),
        forSale: Boolean(forSale),
        ownerId: req.userId!,
      },
    });

    return res.status(201).json(car);
  } catch {
    return res.status(500).json({ error: "Erro ao cadastrar carro." });
  }
});

// 6. Editar carro / alternar anúncio (Protegida + Verificação de dono 403)
app.patch("/cars/:id", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const car = await prisma.car.findUnique({ where: { id } });

    if (!car) {
      return res.status(404).json({ error: "Carro não encontrado." });
    }

    if (car.ownerId !== req.userId) {
      return res
        .status(403)
        .json({ error: "Você não tem permissão para editar este carro." });
    }

    const { brand, model, year, price, forSale } = req.body;

    const updatedCar = await prisma.car.update({
      where: { id },
      data: {
        ...(brand !== undefined ? { brand } : {}),
        ...(model !== undefined ? { model } : {}),
        ...(year !== undefined ? { year: Number(year) } : {}),
        ...(price !== undefined ? { price: Number(price) } : {}),
        ...(forSale !== undefined ? { forSale: Boolean(forSale) } : {}),
      },
    });

    return res.status(200).json(updatedCar);
  } catch {
    return res.status(500).json({ error: "Erro ao atualizar carro." });
  }
});

// 7. Remover carro da garagem (Protegida + Verificação de dono 403)
app.delete("/cars/:id", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const car = await prisma.car.findUnique({ where: { id } });

    if (!car) {
      return res.status(404).json({ error: "Carro não encontrado." });
    }

    if (car.ownerId !== req.userId) {
      return res
        .status(403)
        .json({ error: "Você não tem permissão para excluir este carro." });
    }

    await prisma.car.delete({ where: { id } });
    return res.status(200).json({ message: "Carro removido com sucesso." });
  } catch {
    return res.status(500).json({ error: "Erro ao remover carro." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});