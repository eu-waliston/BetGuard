// src/controller/riskReportController.js

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function generateRiskReport(req, res) {
  const { userId } = req.params;

  try {
    const apostas = await prisma.aposta.findMany({ where: { userId } });
    const depositos = await prisma.deposito.findMany({ where: { userId } });
    const alertas = await prisma.alerta.findMany({ where: { userId } });

    const totalApostado = apostas.reduce((sum, aposta) => sum + aposta.value, 0);
    const totalDepositado = depositos.reduce((sum, dep) => sum + dep.value, 0);

    const alertasPorNivel = {
      baixo: alertas.filter(a => a.type === "baixo").length,
      moderado: alertas.filter(a => a.type === "moderado").length,
      alto: alertas.filter(a => a.type === "alto").length,
    };

    res.status(200).json({
      userId,
      totalApostado,
      totalDepositado,
      alertas: alertasPorNivel,
      observacao: generateObservation(totalApostado, alertasPorNivel),
    });
  } catch (error) {
    console.error("Erro ao gerar relatório:", error);
    res.status(500).json({ error: "Erro interno ao gerar relatório." });
  }
}

function generateObservation(totalApostado, alertasPorNivel) {
  if (alertasPorNivel.alto >= 3) {
    return "Alerta: comportamento de risco muito elevado. Procure ajuda especializada.";
  } else if (totalApostado > 1000) {
    return "Cuidado: alto volume de apostas detectado.";
  } else {
    return "Comportamento dentro dos padrões aceitáveis.";
  }
}

module.exports = { generateRiskReport };
