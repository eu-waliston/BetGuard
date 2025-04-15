// Função para calcular o risco de ludopatia
const { processQuestionnaires, evaluateBetPattern, evaluateDepositPattern, evaluateAlerts, evaluateQuestionnaires, evaluateQuestionnaireResponseFrequency, evaluateBetDepositCorrelation } = require('./riskAssessmentHelpersUtils');

exports.calculateLudopathyRiskScore = (bets, deposits, alerts, questionnaires, startDate, endDate) => {
  const processedQuestionnaires = processQuestionnaires(questionnaires);
  let score = 0;
  const factors = [];

  const betPatternScore = evaluateBetPattern(bets, startDate, endDate);
  score += betPatternScore.score;
  if (betPatternScore.factor) factors.push(betPatternScore.factor);

  const depositPatternScore = evaluateDepositPattern(deposits, startDate, endDate);
  score += depositPatternScore.score;
  if (depositPatternScore.factor) factors.push(depositPatternScore.factor);

  const alertScore = evaluateAlerts(alerts);
  score += alertScore.score;
  if (alertScore.factor) factors.push(alertScore.factor);

  const questionnaireScore = evaluateQuestionnaires(processedQuestionnaires);
  score += questionnaireScore.score;
  if (questionnaireScore.factor) factors.push(questionnaireScore.factor);

  const responseFrequencyScore = evaluateQuestionnaireResponseFrequency(processedQuestionnaires, startDate, endDate);
  score += responseFrequencyScore.score;
  if (responseFrequencyScore.factor) factors.push(responseFrequencyScore.factor);

  const correlationScore = evaluateBetDepositCorrelation(bets, deposits);
  score += correlationScore.score;
  if (correlationScore.factor) factors.push(correlationScore.factor);

  score = Math.max(0, Math.min(100, score));

  let riskLevel;
  let conclusion = '';

  if (score < 25) {
    riskLevel = 'baixo';
    conclusion = 'O usuário apresenta baixo risco de ludopatia. Os padrões de jogo estão dentro de limites saudáveis.';
  } else if (score < 50) {
    riskLevel = 'moderado';
    conclusion = 'O usuário apresenta risco moderado de ludopatia. Recomenda-se monitoramento contínuo e possível intervenção preventiva.';
  } else if (score < 75) {
    riskLevel = 'alto';
    conclusion = 'O usuário apresenta alto risco de ludopatia. Recomenda-se intervenção e possível limitação de acesso ao jogo.';
  } else {
    riskLevel = 'muito alto';
    conclusion = 'O usuário apresenta risco muito alto de ludopatia. Recomenda-se intervenção imediata e possível suspensão temporária de acesso ao jogo. Para suporte especializado, o usuário pode enviar um e-mail para contato@jogoseguroia.com.br solicitando sua consulta gratuita com um profissional de saúde.';
  }

  if (factors.length > 0) {
    conclusion += ' Fatores de risco identificados: ' + factors.join('; ') + '.';
  }

  return {
    score,
    factors,
    conclusion,
    riskLevel,
  };
};
