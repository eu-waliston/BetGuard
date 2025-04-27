const { processIntegratedBet } = require('../services/integratedBetService');

async function integratedBetHandler(req, res) {
  const { userId, betValue } = req.body;

  try {
    const { newBet, questionnaire } = await processIntegratedBet(userId, betValue);

    res.status(201).json({
      message: "Aposta registrada com sucesso!",
      betId: newBet.id,
      questionnaire
    });
  } catch (error) {
    console.error("Erro ao processar aposta integrada:", error);
    res.status(400).json({ error: error.message });
  }
}

module.exports = { integratedBetHandler };
