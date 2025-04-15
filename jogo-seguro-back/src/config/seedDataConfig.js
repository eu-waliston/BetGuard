const { PrismaClient } = require('@prisma/client');
const { v4: uuidv4 } = require('uuid');

const prisma = new PrismaClient();

const userIds = ['user123', 'user456', 'user789'];

const alertTypes = ['tempo', 'deposito', 'aposta'];

const alertMessages = {
  tempo: 'Você está jogando há 3 horas. Deseja continuar?',
  deposito: 'Depósito fora do padrão. Tem certeza que deseja continuar?',
  aposta: 'Aposta fora do padrão detectada. Confirme para continuar.'
};

function randomDate(start = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), end = new Date()) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function randomValue(min = 10, max = 1000) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

async function seedDataConfig() {
  console.log('🌱 Seeding database...');
  
  try {
    await prisma.alerta.deleteMany();
    await prisma.deposito.deleteMany();
    await prisma.aposta.deleteMany();
    await prisma.questionario.deleteMany();
    console.log('✅ Cleared existing data');

    const alertPromises = [];
    for (let i = 0; i < 20; i++) {
      const userId = userIds[Math.floor(Math.random() * userIds.length)];
      const type = alertTypes[Math.floor(Math.random() * alertTypes.length)];

      alertPromises.push(
        prisma.alerta.create({
          data: {
            id: uuidv4(),
            userId,
            type,
            message: alertMessages[type],
            timestamp: randomDate()
          }
        })
      );
    }

    await Promise.all(alertPromises);
    console.log('✅ Created alerts');

    const depositPromises = [];
    for (let i = 0; i < 50; i++) {
      const userId = userIds[Math.floor(Math.random() * userIds.length)];

      depositPromises.push(
        prisma.deposito.create({
          data: {
            userId,
            value: randomValue(50, 500),
            timestamp: randomDate()
          }
        })
      );
    }

    await Promise.all(depositPromises);
    console.log('✅ Created deposits');

    const betPromises = [];
    for (let i = 0; i < 100; i++) {
      const userId = userIds[Math.floor(Math.random() * userIds.length)];

      betPromises.push(
        prisma.aposta.create({
          data: {
            userId,
            value: randomValue(10, 200),
            timestamp: randomDate()
          }
        })
      );
    }

    await Promise.all(betPromises);
    console.log('✅ Created bets');

    const questionnairePromises = [];
    for (let i = 0; i < 10; i++) {
      const userId = userIds[Math.floor(Math.random() * userIds.length)];

      questionnairePromises.push(
        prisma.questionario.create({
          data: {
            userId,
            responses: JSON.stringify(['Yes', 'No', 'Sometimes', 'Never']),
            timestamp: randomDate()
          }
        })
      );
    }

    await Promise.all(questionnairePromises);
    console.log('✅ Created questionnaires');
    
    console.log('✅ Seeding completed!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedDataConfig();
