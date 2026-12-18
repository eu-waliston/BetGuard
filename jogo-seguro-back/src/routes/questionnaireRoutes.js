const express = require('express');
const { submitQuestionnaire, getQuestions, listQuestionnairesByUser } = require('../controller/questionnaireController');

const router = express.Router();
const { authenticateToken, authorizeSelfOrAdmin } = require('../middlewares/authMiddleware');


 /**
 * @swagger
 * /api/questionnaire/sand-submit/:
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
 *               userId: "1"
 *               responses: ["Sim", "Não", "Às vezes", "Sim", "Não"]
 *     responses:
 *       201:
 *         description: Respostas salvas com sucesso
 *       400:
 *         description: Dados inválidos
 *       500:
 *         description: Erro interno
 */
router.post('/api/questionnaire/sand-submit/', authenticateToken, submitQuestionnaire);

// 🚀 Nova rota para buscar perguntas
router.get('/api/questionnaire/questions', getQuestions);

/**
 * @swagger
 * /api/questionnaire/{userId}:
 *   get:
 *     summary: Lista todos os questionários respondidos por um usuário
 *     tags: [Questionário]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Lista de questionários
 *       404:
 *         description: Nenhum questionário encontrado
 *       500:
 *         description: Erro interno
 */
router.get('/api/questionnaire/:userId', authenticateToken, authorizeSelfOrAdmin, listQuestionnairesByUser);

module.exports = router;
