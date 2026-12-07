require('dotenv').config();
const app = require('./app');
const logger = require('./config/logger');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.info(`Servidor a correr em http://localhost:${PORT}`);
  logger.info(
    `Documentação Swagger disponível em http://localhost:${PORT}/api-docs`
  );
});
