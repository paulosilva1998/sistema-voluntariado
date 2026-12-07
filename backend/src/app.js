const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const logger = require('./config/logger');

const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const volunteerRoutes = require('./routes/volunteerRoutes');

const app = express();

// Middlewares essenciais
app.use(cors());
app.use(express.json());

// Log básico de requisições HTTP
app.use((req, res, next) => {
  res.on('finish', () => {
    logger.info(`${req.method} ${req.originalUrl} -> ${res.statusCode}`);
  });
  next();
});

// Documentação da API via Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas da aplicação
app.use('/auth', authRoutes);
app.use('/', authRoutes); // Disponibiliza o endpoint GET /dashboard diretamente na raiz
app.use('/events', eventRoutes);
app.use('/volunteers', volunteerRoutes);

// Middleware global de tratamento de erros
app.use((err, req, res, next) => {
  logger.error(`Erro em ${req.method} ${req.originalUrl}: ${err.message}`, {
    stack: err.stack
  });
  res.status(err.status || 500).json({
    error: err.message || 'Erro interno do servidor'
  });
});

module.exports = app;
