const { calculateLudopathyRiskScore } = require('../utils/riskAssessmentUtils');

exports.calculateLudopathyRiskScore = (bets, deposits, alerts, questionnaires, startDate, endDate) => {
  return calculateLudopathyRiskScore(bets, deposits, alerts, questionnaires, startDate, endDate);
};
