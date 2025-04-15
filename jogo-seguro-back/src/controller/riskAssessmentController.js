const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const riskAssessmentService = require('../services/riskAssessmentService');

exports.getRiskAssessment = async (req, res) => {
  const { userId, bets, deposits, alerts, questionnaires, startDate, endDate } = req.body;

  try {
    // Validação mínima
    if (!userId) {
      return res.status(400).json({ message: "userId é obrigatório." });
    }

    // 1. Calcular risco com base no serviço
    const result = riskAssessmentService.calculateLudopathyRiskScore(
        bets,
        deposits,
        alerts,
        questionnaires,
        startDate,
        endDate
    );

    // 2. Montar a mensagem final
    let mensagem = `O risco identificado é: ${result.riskLevel}.`;
    if (result.riskLevel.toLowerCase() === 'muito alto') {
      mensagem += ' Para uma consulta gratuita com um profissional de saúde, envie um e-mail para contato@jogoseguroia.com.br.';
    }

    // 3. Armazenar relatório no banco
    const relatorio = await prisma.relatorio.create({
      data: {
        userId,
        riskLevel: result.riskLevel,
        mensagem
      }
    });

    // 4. Retornar dados para o front
    res.status(200).json({
      message: 'Avaliação de risco concluída com sucesso.',
      resultado: result,
      relatorio
    });

  } catch (error) {
    console.error("Erro ao processar avaliação de risco:", error);
    res.status(500).json({ message: "Erro ao processar avaliação de risco." });
  }
};
