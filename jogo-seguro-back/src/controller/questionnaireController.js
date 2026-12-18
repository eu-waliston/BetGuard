const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { getLudopatiaQuestions} = require("../services/questionnaireService")

/**
 * Recebe respostas do questionário e salva no banco de dados
 */
async function submitQuestionnaire(req, res) {
  const { responses } = req.body;
  const userId = String(req.user.userId);

  if (!userId || !responses || !Array.isArray(responses)) {
    return res.status(400).json({ error: "responses (array) é obrigatório." });
  }

  const questions = getLudopatiaQuestions();

  if (responses.length !== questions.length) {
    return res.status(400).json({ error: "Número de respostas não corresponde ao número de perguntas." });
  }

  const questionsAndAnswers = questions.map((q, index) => ({
    question: q.text,
    answer: responses[index] || "Sem resposta"
  }));

  try {
    const saved = await prisma.questionario.create({
      data: {
        userId,
        responses: JSON.stringify(questionsAndAnswers),
      }
    });

    res.status(201).json({ message: "Respostas do questionário salvas com sucesso.", data: saved });
  } catch (error) {
    console.error("Erro ao salvar questionário:", error);
    res.status(500).json({ error: "Erro interno ao salvar questionário" });
  }
}

/**
 * Nova função para retornar as perguntas
 */
async function getQuestions(req, res) {
  try {
    const questions = getLudopatiaQuestions();
    res.status(200).json({ questions });
  } catch (error) {
    console.error("❌ Erro ao buscar perguntas:", error);
    res.status(500).json({ error: "Erro ao buscar perguntas." });
  }
}

/**
 * Nova função para retornar as perguntascom base em um usuario 
 */
async function listQuestionnairesByUser(req, res) {
  const { userId } = req.params;

  if (!userId) {
    return res.status(400).json({ error: "Parâmetro userId é obrigatório." });
  }

  try {
    const questionnaires = await prisma.questionario.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' }
    });

    if (!questionnaires.length) {
      return res.status(404).json({ message: "Nenhum questionário encontrado para este usuário." });
    }

    res.status(200).json({ questionnaires });
  } catch (error) {
    console.error("Erro ao listar questionários:", error);
    res.status(500).json({ error: "Erro interno ao buscar questionários." });
  }
}

module.exports = { submitQuestionnaire , getQuestions, listQuestionnairesByUser};
