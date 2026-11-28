```markdown
# GaragemAuto

Aplicação full-stack para cadastro de usuários, gerenciamento privado de veículos em garagem pessoal e divulgação pública de carros à venda.

## Tecnologias Utilizadas

- **Back-end:** Node.js, Express, TypeScript, Prisma ORM, SQLite, JWT e bcryptjs
- **Front-end:** React, TypeScript, Vite e React Router

## Estrutura do Projeto

```text
garagem-fullstack/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── lib/
│   │   │   └── prisma.ts
│   │   ├── middlewares/
│   │   │   └── auth.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── CarCard.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── pages/
│   │   │   ├── Showroom.tsx
│   │   │   ├── MyGarage.tsx
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── types.ts
│   ├── .gitignore
│   └── package.json
└── README.md

```

## Variáveis de Ambiente

Antes de rodar o back-end, crie um arquivo `.env` dentro da pasta `backend/` baseado no arquivo `backend/.env.example`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="sua_chave_secreta_aqui"
PORT=3000

```

## Como Instalar e Rodar

### 1. Back-end

Acesse o diretório do back-end, instale as dependências, execute as migrations do banco de dados SQLite e inicie o servidor:

```bash
cd backend
npm install
npx prisma migrate dev --name init
npm run dev

```

O servidor será iniciado em `http://localhost:3000`.

### 2. Front-end

Em outro terminal, acesse o diretório do front-end, instale as dependências e inicie a aplicação:

```bash
cd frontend
npm install
npm run dev

```

A interface estará disponível em `http://localhost:5173`.

## Rotas da API

| Método | Caminho | Protegida (JWT) | Descrição |
| --- | --- | --- | --- |
| `POST` | `/register` | Não | Cadastra um novo usuário com senha criptografada |
| `POST` | `/login` | Não | Autentica o usuário e retorna o token JWT |
| `GET` | `/cars/public` | Não | Lista todos os veículos marcados como à venda |
| `GET` | `/cars` | Sim | Lista os veículos cadastrados na garagem do usuário logado |
| `POST` | `/cars` | Sim | Adiciona um novo veículo à garagem do usuário logado |
| `PATCH` | `/cars/:id` | Sim | Atualiza dados ou status de venda de um veículo do próprio usuário |
| `DELETE` | `/cars/:id` | Sim | Remove um veículo da garagem do próprio usuário |

```

```