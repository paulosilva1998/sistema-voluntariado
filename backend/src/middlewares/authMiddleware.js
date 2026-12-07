require('dotenv').config();
const jwt = require('jsonwebtoken');
const logger = require('../config/logger');

const SECRET = process.env.JWT_SECRET || 'chave_secreta_jwt_ifrs_2026';

/**
 * Middleware para validar o token JWT nas rotas protegidas
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    logger.warn(`Acesso negado em ${req.originalUrl}: token não fornecido.`);
    return res
      .status(401)
      .json({ message: 'Acesso negado. Token não fornecido.' });
  }

  const parts = authHeader.split(' ');

  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    logger.warn(`Formato de token inválido em ${req.originalUrl}.`);
    return res.status(401).json({
      message: 'Erro no formato do token. Formato esperado: Bearer <token>'
    });
  }

  const token = parts[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded; // Injeta os dados do payload { email, role } na requisição
    return next();
  } catch (err) {
    logger.warn(
      `Token inválido ou expirado em ${req.originalUrl}: ${err.message}`
    );
    return res.status(401).json({ message: 'Token inválido ou expirado.' });
  }
}

module.exports = authMiddleware;
