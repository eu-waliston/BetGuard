const riskAssessmentService = require('../services/riskAssessmentService');

exports.getRiskAssessment = (req, res) => {
  const { bets, deposits, alerts, questionnaires, startDate, endDate } = req.body;

  try {
    const result = riskAssessmentService.calculateLudopathyRiskScore(bets, deposits, alerts, questionnaires, startDate, endDate);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
