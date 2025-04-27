const { getLudopatiaQuestions } = require('../services/questionnaireService');
const riskAssessmentService = require('../services/riskAssessmentService');

exports.getRiskAssessment = (req, res) => {
  const { bets, deposits, alerts, questionnaires, startDate, endDate } = req.body;

  try {
    const result = riskAssessmentService.calculateLudopathyRiskScore(bets, deposits, alerts, questionnaires, startDate, endDate);

    // 🔥 Aqui chamamos o questionário
    const questions = getLudopatiaQuestions();
    console.log("Questionário gerado para o usuário:", questions);

    // Retorna o risco + perguntas
    res.json({ riskResult: result, questionnaire: questions });

  } catch (error) {
    console.error("Erro no getRiskAssessment:", error);
    res.status(500).json({ message: error.message });
  }
};
