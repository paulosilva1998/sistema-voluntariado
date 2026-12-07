const prisma = require('../config/prisma');

/**
 * Modelo para manipulação de eventos e vagas na base de dados via Prisma.
 */
class EventModel {
  /**
   * Obtém a lista completa de eventos registados.
   * @returns {Promise<Array<Object>>} Lista de eventos.
   */
  static async findAll() {
    return prisma.events.findMany();
  }

  /**
   * Encontra um evento específico pelo seu identificador primário.
   * @param {number|string} id - ID do evento.
   * @returns {Promise<Object|null>} O registo do evento ou null se não for encontrado.
   */
  static async findById(id) {
    return prisma.events.findUnique({
      where: { id: Number(id) }
    });
  }

  /**
   * Conta quantos voluntários estão inscritos num evento.
   * @param {number|string} eventId - ID do evento a analisar.
   * @returns {Promise<number>} Número de inscrições registadas.
   */
  static async countVolunteersInEvent(eventId) {
    return prisma.event_volunteers.count({
      where: { event_id: Number(eventId) }
    });
  }

  /**
   * Cria um novo registo de evento na base de dados.
   * @param {Object} eventData - Informações do novo evento.
   * @returns {Promise<Object>} Registo criado com o identificador atribuído.
   */
  static async create(eventData) {
    const { title, description, date, location, max_volunteers } = eventData;
    return prisma.events.create({
      data: {
        title,
        description,
        date: new Date(date),
        location,
        max_volunteers: Number(max_volunteers)
      }
    });
  }

  /**
   * Atualiza as informações de um evento existente.
   * @param {number|string} id - ID do evento a atualizar.
   * @param {Object} eventData - Novos dados do evento.
   * @returns {Promise<Object>} Objeto atualizado.
   */
  static async update(id, eventData) {
    const { title, description, date, location, max_volunteers } = eventData;
    return prisma.events.update({
      where: { id: Number(id) },
      data: {
        title,
        description,
        date: new Date(date),
        location,
        max_volunteers: Number(max_volunteers)
      }
    });
  }

  /**
   * Remove um evento da base de dados.
   * @param {number|string} id - ID do evento a eliminar.
   * @returns {Promise<boolean>} Retorna verdadeiro se a linha foi apagada com sucesso.
   */
  static async delete(id) {
    try {
      await prisma.events.delete({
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

module.exports = EventModel;
