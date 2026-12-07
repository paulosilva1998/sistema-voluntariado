const prisma = require('../config/prisma');

/**
 * Modelo para manipulação de voluntários na base de dados via Prisma.
 */
class VolunteerModel {
  /**
   * Lista todos os voluntários registados.
   * @returns {Promise<Array<Object>>} Lista de voluntários.
   */
  static async findAll() {
    return prisma.volunteers.findMany();
  }

  /**
   * Obtém os dados de um voluntário pelo seu ID.
   * @param {number|string} id - ID do voluntário.
   * @returns {Promise<Object|null>} Registo do voluntário ou null.
   */
  static async findById(id) {
    return prisma.volunteers.findUnique({
      where: { id: Number(id) }
    });
  }

  /**
   * Insere um novo voluntário.
   * @param {Object} data - Dados do voluntário (name, email, phone, skills).
   * @returns {Promise<Object>} Objeto criado com o novo ID.
   */
  static async create(data) {
    const { name, email, phone, skills } = data;
    return prisma.volunteers.create({
      data: {
        name,
        email,
        phone,
        skills
      }
    });
  }

  /**
   * Atualiza as informações cadastrais de um voluntário.
   * @param {number|string} id - ID do voluntário.
   * @param {Object} data - Dados atualizados.
   * @returns {Promise<Object>} Dados consolidados.
   */
  static async update(id, data) {
    const { name, email, phone, skills } = data;
    return prisma.volunteers.update({
      where: { id: Number(id) },
      data: {
        name,
        email,
        phone,
        skills
      }
    });
  }

  /**
   * Apaga o registo de um voluntário.
   * @param {number|string} id - ID do voluntário.
   * @returns {Promise<boolean>} Sucesso da remoção.
   */
  static async delete(id) {
    try {
      await prisma.volunteers.delete({
        where: { id: Number(id) }
      });
      return true;
    } catch (err) {
      if (err.code === 'P2025') {
        return false;
      }
      throw err;
    }
  }
}

module.exports = VolunteerModel;
