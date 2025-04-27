const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { getLudopatiaQuestions} = require("../services/questionnaireService")

/**
 * Função para receber e salvar respostas
 */
async function submitQuestionnaire(req, res) {
  const { userId, responses } = req.body;

  if (!userId || !responses || !Array.isArray(responses)) {
    return res.status(400).json({ error: "Parâmetros inválidos: informe userId e responses." });
  }

  try {
    const saved = await prisma.questionario.create({
      data: {
        userId,
        responses: JSON.stringify(responses),
      }
    });

    res.status(201).json({ message: "Respostas salvas com sucesso.", data: saved });
  } catch (error) {
    console.error("❌ Erro ao salvar questionário:", error);
    res.status(500).json({ error: "Erro interno." });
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

module.exports = { submitQuestionnaire , getQuestions};
