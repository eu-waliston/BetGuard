const { subDays } = require("date-fns");

function calculateLudopathyRiskScore(
  bets,
  deposits,
  alerts,
  questionnaires,
  startDate,
  endDate
) {
  const processedQuestionnaires = processQuestionnaires(questionnaires);

  let score = 0;
  const factors = [];

  const betPatternScore = evaluateBetPattern(bets, startDate, endDate);
  score += betPatternScore.score;
  if (betPatternScore.factor) {
    factors.push(betPatternScore.factor);
  }

  const depositPatternScore = evaluateDepositPattern(deposits, startDate, endDate);
  score += depositPatternScore.score;
  if (depositPatternScore.factor) {
    factors.push(depositPatternScore.factor);
  }

  const alertScore = evaluateAlerts(alerts);
  score += alertScore.score;
  if (alertScore.factor) {
    factors.push(alertScore.factor);
  }

  const questionnaireScore = evaluateQuestionnaires(processedQuestionnaires);
  score += questionnaireScore.score;
  if (questionnaireScore.factor) {
    factors.push(questionnaireScore.factor);
  }

  const responseFrequencyScore = evaluateQuestionnaireResponseFrequency(processedQuestionnaires, startDate, endDate);
  score += responseFrequencyScore.score;
  if (responseFrequencyScore.factor) {
    factors.push(responseFrequencyScore.factor);
  }

  const correlationScore = evaluateBetDepositCorrelation(bets, deposits);
  score += correlationScore.score;
  if (correlationScore.factor) {
    factors.push(correlationScore.factor);
  }

  score = Math.max(0, Math.min(100, score));

  let riskLevel;
  let conclusion = "";

  if (score < 25) {
    riskLevel = "baixo";
    conclusion = "O usuário apresenta baixo risco de ludopatia. Os padrões de jogo estão dentro de limites saudáveis.";
  } else if (score < 50) {
    riskLevel = "moderado";
    conclusion =
      "O usuário apresenta risco moderado de ludopatia. Recomenda-se monitoramento contínuo e possível intervenção preventiva.";
  } else if (score < 75) {
    riskLevel = "alto";
    conclusion =
      "O usuário apresenta alto risco de ludopatia. Recomenda-se intervenção e possível limitação de acesso ao jogo.";
  } else {
    riskLevel = "muito alto";
    conclusion =
      "O usuário apresenta risco muito alto de ludopatia. Recomenda-se intervenção imediata e possível suspensão temporária de acesso ao jogo.";
  }

  if (factors.length > 0) {
    conclusion += " Fatores de risco identificados: " + factors.join("; ") + ".";
  }

  return {
    score,
    factors,
    conclusion,
    riskLevel,
  };
}

function processQuestionnaires(questionnaires) {
  return questionnaires.map((q) => {
    try {
      const data = JSON.parse(q.responses);
      return {
        type: data.questionnaireType || "desconhecido",
        riskLevel: data.evaluation?.riskLevel || "desconhecido",
        timestamp: q.timestamp,
      };
    } catch (e) {
      return {
        type: "desconhecido",
        riskLevel: "desconhecido",
        timestamp: q.timestamp,
      };
    }
  });
}

function evaluateBetPattern(bets, startDate, endDate) {
  if (bets.length === 0) return { score: 0 };

  const values = bets.map((b) => b.value);
  const avgBet = values.reduce((sum, val) => sum + val, 0) / values.length;
  const stdDevBet = Math.sqrt(values.reduce((sum, val) => sum + Math.pow(val - avgBet, 2), 0) / values.length);

  const unusualBets = values.filter((v) => v > avgBet + 2 * stdDevBet);
  const unusualBetsPercentage = (unusualBets.length / values.length) * 100;

  const daysDiff = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
  const betsPerDay = bets.length / daysDiff;

  let score = 0;
  let factor;

  if (unusualBetsPercentage > 20) {
    score += 25;
    factor = "Alta porcentagem de apostas incomuns";
  } else if (unusualBetsPercentage > 10) {
    score += 15;
    factor = "Presença significativa de apostas incomuns";
  } else if (unusualBetsPercentage > 5) {
    score += 10;
    factor = "Algumas apostas incomuns detectadas";
  }

  if (betsPerDay > 10) {
    score += 25;
    factor = factor ? `${factor}; Alta frequência de apostas` : "Alta frequência de apostas";
  } else if (betsPerDay > 5) {
    score += 15;
    factor = factor ? `${factor}; Frequência moderada de apostas` : "Frequência moderada de apostas";
  }

  return { score, factor };
}

function evaluateDepositPattern(deposits, startDate, endDate) {
  if (deposits.length === 0) return { score: 0 };

  const values = deposits.map((d) => d.value);
  const avgDeposit = values.reduce((sum, val) => sum + val, 0) / values.length;
  const stdDevDeposit = Math.sqrt(values.reduce((sum, val) => sum + Math.pow(val - avgDeposit, 2), 0) / values.length);

  const unusualDeposits = values.filter((v) => v > avgDeposit + 2 * stdDevDeposit);
  const unusualDepositsPercentage = (unusualDeposits.length / values.length) * 100;

  const daysDiff = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
  const depositsPerDay = deposits.length / daysDiff;

  let score = 0;
  let factor;

  if (unusualDepositsPercentage > 20) {
    score += 25;
    factor = "Alta porcentagem de depósitos incomuns";
  } else if (unusualDepositsPercentage > 10) {
    score += 15;
    factor = "Presença significativa de depósitos incomuns";
  } else if (unusualDepositsPercentage > 5) {
    score += 10;
    factor = "Alguns depósitos incomuns detectados";
  }

  if (depositsPerDay > 3) {
    score += 25;
    factor = factor ? `${factor}; Alta frequência de depósitos` : "Alta frequência de depósitos";
  } else if (depositsPerDay > 1) {
    score += 15;
    factor = factor ? `${factor}; Frequência moderada de depósitos` : "Frequência moderada de depósitos";
  }

  return { score, factor };
}

function evaluateAlerts(alerts) {
  if (alerts.length === 0) return { score: 0 };

  const alertsByType = {};
  alerts.forEach((alert) => {
    alertsByType[alert.type] = (alertsByType[alert.type] || 0) + 1;
  });

  let score = 0;
  let factor;

  if (alerts.length > 10) {
    score += 25;
    factor = "Grande quantidade de alertas";
  } else if (alerts.length > 5) {
    score += 15;
    factor = "Quantidade significativa de alertas";
  } else if (alerts.length > 2) {
    score += 10;
    factor = "Alguns alertas detectados";
  }

  if (alertsByType["tempo"] && alertsByType["tempo"] > 3) {
    score += 15;
    factor = factor ? `${factor}; Múltiplos alertas de tempo de jogo` : "Múltiplos alertas de tempo de jogo";
  }

  return { score, factor };
}

function evaluateQuestionnaires(questionnaires) {
  if (questionnaires.length === 0) return { score: 0 };

  const countByRiskLevel = {};
  questionnaires.forEach((q) => {
    countByRiskLevel[q.riskLevel] = (countByRiskLevel[q.riskLevel] || 0) + 1;
  });

  let score = 0;
  let factor;

  const highRiskCount = countByRiskLevel["alto"] || 0;
  const moderateRiskCount = countByRiskLevel["moderado"] || 0;

  if (highRiskCount > 0) {
    score += 30;
    factor = "Questionário(s) indicando alto risco";
  } else if (moderateRiskCount > 0) {
    score += 15;
    factor = "Questionário(s) indicando risco moderado";
  }

  const riskQuestionnaires = highRiskCount + moderateRiskCount;
  if (riskQuestionnaires > questionnaires.length / 2) {
    score += 15;
    factor = factor ? `${factor}; Maioria dos questionários com risco` : "Maioria dos questionários com risco";
  }

  return { score, factor };
}

function evaluateQuestionnaireResponseFrequency(questionnaires, startDate, endDate) {
  if (questionnaires.length === 0) return { score: 0 };

  const daysDiff = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
  const responsesPerDay = questionnaires.length / daysDiff;

  let score = 0;
  let factor;

  if (responsesPerDay > 1) {
    score += 25;
    factor = "Alta frequência de respostas aos questionários";
  } else if (responsesPerDay > 0.5) {
    score += 15;
    factor = "Frequência moderada de respostas aos questionários";
  }

  return { score, factor };
}

function evaluateBetDepositCorrelation(bets, deposits) {
  if (bets.length === 0 || deposits.length === 0) return { score: 0 };

  const betTimes = bets.map((b) => b.timestamp);
  const depositTimes = deposits.map((d) => d.timestamp);

  let score = 0;
  let factor;

  let coincidentCount = 0;
  betTimes.forEach((betTime) => {
    depositTimes.forEach((depositTime) => {
      if (Math.abs(betTime - depositTime) < 24 * 60 * 60 * 1000) {
        coincidentCount++;
      }
    });
  });

  if (coincidentCount > 5) {
    score += 25;
    factor = "Alta correlação entre apostas e depósitos";
  } else if (coincidentCount > 2) {
    score += 15;
    factor = "Correlação moderada entre apostas e depósitos";
  }

  return { score, factor };
}

module.exports = { calculateLudopathyRiskScore };
