const prisma = require('../config/prisma');

/**
 * Procura um utilizador na base de dados através do e-mail.
 * @param {string} email - E-mail do utilizador a procurar.
 * @returns {Promise<Object|null>} Retorna os dados do utilizador ou null caso não exista.
 */
async function findByEmail(email) {
  return prisma.users.findUnique({
    where: { email }
  });
}

module.exports = { findByEmail };
