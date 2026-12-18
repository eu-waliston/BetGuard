const { processIntegratedBet } = require('../services/integratedBetService');
const { monitorRisk } = require("../services/riskMonitoringService");

async function integratedBetHandler(req, res) {
  const { betValue } = req.body;
  const userId = String(req.user.userId);

  try {
    const { newBet, questionnaire } = await processIntegratedBet(userId, betValue);
    const riskLevel = await monitorRisk(userId, betValue);  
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
