const prisma = require("./prismaService");

async function processIntegratedBet(userId, betValue) {
  const amount = Number(betValue);
  const normalizedUserId = String(userId);

  if (!/^\d+$/.test(normalizedUserId) || Number(normalizedUserId) <= 0 || !Number.isFinite(amount) || amount <= 0) {
    throw new Error("Dados inválidos para realizar a aposta.");
  }

  return prisma.$transaction(async (tx) => {
    const deposits = await tx.deposito.findMany({
      where: { userId: normalizedUserId },
      orderBy: { timestamp: "asc" },
    });

    const availableBalance = deposits.reduce((total, deposit) => total + Number(deposit.value), 0);
    if (availableBalance < amount) throw new Error("Saldo insuficiente para realizar a aposta.");

    let remaining = amount;
    for (const deposit of deposits) {
      if (remaining <= 0) break;
      const depositValue = Number(deposit.value);

      if (depositValue <= remaining) {
        remaining -= depositValue;
        await tx.deposito.delete({ where: { id: deposit.id } });
      } else {
        await tx.deposito.update({
          where: { id: deposit.id },
          data: { value: depositValue - remaining },
        });
        remaining = 0;
      }
    }

    const newBet = await tx.aposta.create({
      data: { userId: normalizedUserId, value: amount },
    });

    return { newBet, questionnaire: generateQuestionnaire() };
  }, { isolationLevel: "Serializable" });
}

function generateQuestionnaire() {
  return {
    title: "Autoavaliação de Jogo Responsável",
    questions: [
      { id: "q1", text: "Você sente necessidade de apostar valores cada vez maiores?" },
      { id: "q2", text: "Você já tentou parar de apostar e não conseguiu?" },
      { id: "q3", text: "Você sente que perde o controle quando está apostando?" },
      { id: "q4", text: "Você já mentiu para pessoas próximas sobre quanto apostou?" },
      { id: "q5", text: "Você aposta para escapar de problemas ou sentimentos ruins?" },
    ],
  };
}

module.exports = { processIntegratedBet };
