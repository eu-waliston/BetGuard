const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();


async function processIntegratedBet(userId, betValue) {
  if (!userId || !betValue || isNaN(betValue) || betValue <= 0) {
    throw new Error("Dados inválidos para realizar a aposta.");
  }

  const deposits = await prisma.deposito.findMany({
    where: { userId },
    orderBy: { timestamp: 'asc' } // mais antigos primeiro
  });

  let remainingBet = betValue;

  for (const deposit of deposits) {
    if (remainingBet <= 0) break;

    if (deposit.value <= remainingBet) {
      remainingBet -= deposit.value;
      await prisma.deposito.delete({ where: { id: deposit.id } });
    } else {
      await prisma.deposito.update({
        where: { id: deposit.id },
        data: { value: deposit.value - remainingBet }
      });
      remainingBet = 0;
    }
  }

  if (remainingBet > 0) {
    throw new Error("Saldo insuficiente para realizar a aposta.");
  }

  const newBet = await prisma.aposta.create({
    data: {
      userId,
      value: betValue
    }
  });

  const questionnaire = generateQuestionnaire();



  return { newBet, questionnaire };
}

function generateQuestionnaire() {
  const questions = [
    { id: "q1", text: "Você sente necessidade de apostar valores cada vez maiores?" },
    { id: "q2", text: "Você já tentou parar de apostar e não conseguiu?" },
    { id: "q3", text: "Você sente que perde o controle quando está apostando?" },
    { id: "q4", text: "Você já mentiu para pessoas próximas sobre quanto apostou?" },
    { id: "q5", text: "Você aposta para escapar de problemas ou sentimentos ruins?" }
  ];

  return {
    title: "Autoavaliação de Jogo Responsável",
    questions
  };
}

module.exports = { processIntegratedBet };
