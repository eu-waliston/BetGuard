const  express = require('express');
const { generateLudopatiaReport } = require('../controller/reportController');
const reportController = require('../controller/reportController');

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Rotas para geração de relatórios
 */

// /**
//  * @swagger
//  * /api/questionnaire/submit:
//  *   post:
//  *     summary: Gera um relatório de ludopatia com base nas respostas do questionário
//  *     tags: [Reports]
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               answers:
//  *                 type: array
//  *                 description: Lista de respostas do questionário
//  *                 items:
//  *                   type: string
//  *                   example: "Sim"
//  *     responses:
//  *       200:
//  *         description: Relatório de ludopatia gerado com sucesso
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 message:
//  *                   type: string
//  *                   example: "Relatório gerado com sucesso"
//  *                 report:
//  *                   type: object
//  *                   description: Dados do relatório de ludopatia
//  *       400:
//  *         description: Dados inválidos ou incompletos
//  *       500:
//  *         description: Erro interno do servidor
//  */
// router.post('/api/questionnaire/submit', reportController.generateLudopatiaReport);

/**
 * @swagger
 * /api/reports/{userId}:
 *   get:
 *     summary: Retorna todos os relatórios de um usuário específico
 *     tags: [Relatórios]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         description: ID do usuário
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de relatórios encontrados
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 reports:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       userId:
 *                         type: string
 *                       riskLevel:
 *                         type: string
 *                       mensagem:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *       404:
 *         description: Nenhum relatório encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/api/reports/:userId', reportController.getReportsByUser);

/**
 * @swagger
 * /api/reports:
 *   get:
 *     summary: Retorna todos os relatórios do sistema (admin)
 *     tags: [Relatórios]
 *     responses:
 *       200:
 *         description: Lista de todos os relatórios
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 reports:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       userId:
 *                         type: string
 *                       riskLevel:
 *                         type: string
 *                       mensagem:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *       500:
 *         description: Erro ao buscar relatórios
 */
router.get('/api/reports', reportController.getAllReports);

module.exports = router;
