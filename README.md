# Sistema de Gestão de Voluntariado - IFRS

Aplicação web full-stack desenvolvida para a gestão e divulgação de ações sociais e voluntários, estruturada com controle de acessos por papéis (RBAC), autenticação via JSON Web Tokens (JWT), persistência com **Prisma ORM**, logs estruturados com **Winston** e documentação interativa através do **Swagger (OpenAPI 3.0)**.

---

## 🛠️ Tecnologias Utilizadas

### Back-end
- **Node.js** e **Express**
- **Prisma ORM** (`@prisma/client` e Prisma Migrate) para modelagem, migrações e acesso ao banco de dados
- **Winston** para registro estruturado de logs da aplicação e erros
- **JSON Web Token (`jsonwebtoken`)** para autenticação e sessões sem estado
- **Bcrypt / Hash de senhas** para armazenamento seguro de credenciais
- **Swagger UI Express** e **Swagger-JSDoc** para documentação interativa da API
- **Dotenv** e **CORS**

### Front-end
- **React** (inicializado com **Vite**)
- **React Router** para controle de rotas protegidas e navegação SPA
- **Axios** para consumo de serviços HTTP REST

### Base de Dados
- **MySQL** relacional (gerenciado via Prisma Schema e Migrations)

---

## 📂 Estrutura do Repositório

```text
sistema-voluntariado/
├── backend/
│   ├── logs/
│   │   ├── combined.log
│   │   └── error.log
│   ├── prisma/
│   │   ├── migrations/
│   │   │   └── 0_init_p2/
│   │   │       └── migration.sql
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   │   ├── logger.js
│   │   │   ├── prisma.js
│   │   │   └── swagger.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── eventController.js
│   │   │   └── volunteerController.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   └── roleMiddleware.js
│   │   ├── models/
│   │   │   ├── eventModel.js
│   │   │   ├── userModel.js
│   │   │   └── volunteerModel.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── eventRoutes.js
│   │   │   └── volunteerRoutes.js
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── eventService.js
│   │   │   └── volunteerService.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── prisma.config.ts
│   └── tests.rest
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Events.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Volunteers.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── database.sql
└── README.md









