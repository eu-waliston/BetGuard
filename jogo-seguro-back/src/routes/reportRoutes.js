const  express = require('express');
const { generateLudopatiaReport } = require('../controller/reportController');

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Rotas para geração de relatórios
 */

/**
 * @swagger
 * /api/questionnaire/submit:
 *   post:
 *     summary: Gera um relatório de ludopatia com base nas respostas do questionário
 *     tags: [Reports]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               answers:
 *                 type: array
 *                 description: Lista de respostas do questionário
 *                 items:
 *                   type: string
 *                   example: "Sim"
 *     responses:
 *       200:
 *         description: Relatório de ludopatia gerado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Relatório gerado com sucesso"
 *                 report:
 *                   type: object
 *                   description: Dados do relatório de ludopatia
 *       400:
 *         description: Dados inválidos ou incompletos
 *       500:
 *         description: Erro interno do servidor
 */
router.post('/api/questionnaire/submit', generateLudopatiaReport);

module.exports = router;
