const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

async function main() {
  await prisma.users.upsert({
    where: { email: 'admin@voluntariado.org' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@voluntariado.org',
      password: '123',
      role: 'admin'
    }
  });

  const evento = await prisma.events.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: 'Ação Solidária Centro',
      description: 'Distribuição de kits e apoio comunitário.',
      date: new Date('2026-12-20'),
      location: 'Centro Comunitário',
      max_volunteers: 30
    }
  });

  const voluntario = await prisma.volunteers.upsert({
    where: { email: 'carlos.souza@email.com' },
    update: {},
    create: {
      name: 'Carlos Souza',
      email: 'carlos.souza@email.com',
      phone: '54999887766',
      skills: 'Logística e atendimento'
    }
  });

  await prisma.event_volunteers.upsert({
    where: {
      event_id_volunteer_id: {
        event_id: evento.id,
        volunteer_id: voluntario.id
      }
    },
    update: {},
    create: {
      event_id: evento.id,
      volunteer_id: voluntario.id
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
