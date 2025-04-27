// src/routes/questionnaireRoutes.js

const express = require('express');
const { submitQuestionnaire, getQuestions } = require('../controller/questionnaireController');

const router = express.Router();

/**
 * @swagger
 * /api/questionnaire/submit:
 *   post:
 *     summary: Submete respostas do questionário de ludopatia
 *     tags: [Questionário]
 *     requestBody:
 *       description: Dados do usuário e respostas
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *               responses:
 *                 type: array
 *                 items:
 *                   type: string
 *             example:
 *               userId: "user123"
 *               responses: ["Sim", "Não", "Às vezes"]
 *     responses:
 *       201:
 *         description: Respostas salvas com sucesso
 *       400:
 *         description: Dados inválidos
 *       500:
 *         description: Erro interno
 */
router.post('/api/questionnaire/submit', submitQuestionnaire);

// 🚀 Nova rota para buscar perguntas
router.get('/api/questionnaire/questions', getQuestions);

module.exports = router;
