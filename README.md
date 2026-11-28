# GaragemAuto

Aplicação full-stack para cadastro de usuários, gerenciamento de veículos em garagens pessoais e divulgação pública de automóveis disponíveis para venda.

## Tecnologias

**Back-end**
- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite
- JWT
- bcryptjs

**Front-end**
- React
- TypeScript
- Vite
- React Router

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

## Configuração do Ambiente

Antes de iniciar o back-end, crie um arquivo `.env` dentro da pasta `backend/`, utilizando como referência o arquivo `.env.example`.

Configure as seguintes variáveis:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="sua_chave_secreta_aqui"
PORT=3000
```

## Instalação e Execução

### 1. Back-end

Acesse o diretório do back-end, instale as dependências, execute as migrations do banco de dados e inicie o servidor:

```bash
cd backend
npm install
npx prisma migrate dev --name init
npm run dev
```

O servidor estará disponível em:

`http://localhost:3000`

### 2. Front-end

Em um novo terminal, acesse o diretório do front-end, instale as dependências e inicie a aplicação:

```bash
cd frontend
npm install
npm run dev
```

A interface estará disponível em:

`http://localhost:5173`

## Rotas da API

| Método | Endpoint | Autenticação | Descrição |
|:---:|---|:---:|---|
| `POST` | `/register` | Não | Cadastra um novo usuário com senha criptografada. |
| `POST` | `/login` | Não | Autentica o usuário e retorna um token JWT. |
| `GET` | `/cars/public` | Não | Lista os veículos disponíveis para venda. |
| `GET` | `/cars` | Sim | Lista os veículos da garagem do usuário autenticado. |
| `POST` | `/cars` | Sim | Adiciona um novo veículo à garagem do usuário. |
| `PATCH` | `/cars/:id` | Sim | Atualiza os dados ou o status de venda de um veículo próprio. |
| `DELETE` | `/cars/:id` | Sim | Remove um veículo da garagem do usuário autenticado. |

## Autenticação e Segurança

- Autenticação de usuários utilizando JSON Web Token (JWT).
- Senhas armazenadas com hash por meio do bcryptjs.
- Rotas privadas protegidas por middleware de autenticação.
- Controle de acesso aos veículos, garantindo que cada usuário gerencie apenas os próprios registros.

---

Desenvolvido como projeto full-stack utilizando tecnologias modernas do ecossistema JavaScript e TypeScript.
