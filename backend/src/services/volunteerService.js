const VolunteerModel = require('../models/volunteerModel');
const logger = require('../config/logger');

/**
 * Serviço responsável pela gestão e consistência de voluntários.
 */
class VolunteerService {
  /**
   * Devolve a relação de todos os voluntários.
   * @returns {Promise<Array<Object>>}
   */
  static async listVolunteers() {
    return await VolunteerModel.findAll();
  }

  /**
   * Regista um novo voluntário com validação de campos essenciais.
   * @param {Object} data - Dados do voluntário (name, email, phone, skills).
   * @returns {Promise<Object>}
   */
  static async createVolunteer(data) {
    if (!data.name || !data.email || !data.phone) {
      logger.warn(
        'Tentativa de cadastrar voluntário com campos obrigatórios ausentes.'
      );
      throw new Error(
        'Nome, e-mail e telefone são de preenchimento obrigatório.'
      );
    }

    const created = await VolunteerModel.create({
      name: data.name,
      email: data.email,
      phone: data.phone,
      skills: data.skills || ''
    });

    logger.info(
      `Novo voluntário cadastrado: "${created.name}" (ID: ${created.id}).`
    );
    return created;
  }

  /**
   * Atualiza as informações de um voluntário.
   * @param {number|string} id - ID do voluntário.
   * @param {Object} data - Dados a atualizar.
   * @returns {Promise<Object>}
   */
  static async updateVolunteer(id, data) {
    const existing = await VolunteerModel.findById(id);
    if (!existing) {
      logger.warn(`Tentativa de atualizar voluntário inexistente (ID: ${id}).`);
      throw new Error('Voluntário não encontrado para atualização.');
    }

    const updated = await VolunteerModel.update(id, {
      name: data.name || existing.name,
      email: data.email || existing.email,
      phone: data.phone || existing.phone,
      skills: data.skills !== undefined ? data.skills : existing.skills
    });

    logger.info(`Voluntário atualizado (ID: ${id}).`);
    return updated;
  }

  /**
   * Remove o registo de um voluntário.
   * @param {number|string} id - ID do voluntário.
   * @returns {Promise<boolean>}
   */
  static async deleteVolunteer(id) {
    const deleted = await VolunteerModel.delete(id);
    if (!deleted) {
      logger.warn(`Tentativa de remover voluntário inexistente (ID: ${id}).`);
      throw new Error('Voluntário não encontrado para remoção.');
    }

    logger.info(`Voluntário removido (ID: ${id}).`);
    return true;
  }
}

module.exports = VolunteerService;
