const { processIntegratedBet } = require('../services/integratedBetService');
const { monitorRisk } = require("../services/riskMonitoringService");

async function integratedBetHandler(req, res) {
  const { betValue } = req.body;
  const userId = String(req.user.userId);

  try {
    const { newBet, questionnaire } = await processIntegratedBet(userId, betValue);
    let riskLevel = "indisponível";
    try {
      riskLevel = await monitorRisk(userId, Number(betValue));
    } catch (riskError) {
      console.error("Aposta registrada, mas não foi possível gerar o alerta de risco:", riskError);
    }
    res.status(201).json({
      message: "Aposta registrada com sucesso!",
      betId: newBet.id,
      questionnaire,
      riskLevel
    });
  } catch (error) {
    console.error("Erro ao processar aposta integrada:", error);
    res.status(400).json({ error: error.message });
  }
}

module.exports = { integratedBetHandler };
