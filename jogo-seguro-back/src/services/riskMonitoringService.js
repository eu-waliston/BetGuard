// src/services/riskMonitoringService.js

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/**
 * Função que avalia o risco de uma aposta e gera um alerta no banco de dados.
 * @param {string} userId - ID do usuário.
 * @param {number} betValue - Valor da aposta.
 */
async function monitorRisk(userId, betValue) {
  let riskLevel = "baixo";

  if (betValue >= 100 && betValue <= 500) {
    riskLevel = "moderado";
  } else if (betValue > 500) {
    riskLevel = "alto";
  }

  // Cria um alerta no banco
  await prisma.alerta.create({
    data: {
      userId,
      type: riskLevel,
      message: `Alerta de risco: nível ${riskLevel} - aposta de R$${betValue.toFixed(2)}.`,
    },
  });

  return riskLevel;
}

module.exports = { monitorRisk };
