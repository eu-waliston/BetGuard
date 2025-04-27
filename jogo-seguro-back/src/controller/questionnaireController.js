// src/controller/questionnaireController.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * Recebe respostas do questionário e salva no banco de dados
 */
async function submitQuestionnaire(req, res) {
  const { userId, responses } = req.body;

  if (!userId || !responses || !Array.isArray(responses)) {
    return res.status(400).json({ error: "userId e responses (array) são obrigatórios." });
  }

  try {
    const saved = await prisma.questionario.create({
      data: {
        userId,
        responses: JSON.stringify(responses), // 💾 Salvando como JSON no campo "responses"
      }
    });

    res.status(201).json({
      message: "Respostas do questionário salvas com sucesso.",
      data: saved
    });
  } catch (error) {
    console.error("Erro ao salvar questionário:", error);
    res.status(500).json({ error: "Erro interno ao salvar questionário" });
  }
}

module.exports = { submitQuestionnaire };
