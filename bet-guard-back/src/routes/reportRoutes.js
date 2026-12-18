const  express = require('express');
const { getReportsByUser, getAllReports, generateLudopatiaReport, generatePDFReport } = require('../controller/reportController');
const {generateRiskReport} = require("../controller/riskReportController")

const router = express.Router();
const { authenticateToken, requireAdmin, authorizeSelfOrAdmin } = require('../middlewares/authMiddleware');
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
router.post('/api/questionnaire/submit', authenticateToken, generateLudopatiaReport);

/**
 * @swagger
 * /api/reports/{userId}:
 *   get:
 *     summary: Retorna todos os relatórios de um usuário específico
 *     tags: [Reports]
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
router.get('/api/reports/:userId', authenticateToken, authorizeSelfOrAdmin, getReportsByUser);

/**
 * @swagger
 * /api/reports:
 *   get:
 *     summary: Retorna todos os relatórios do sistema (admin)
 *     tags: [Reports]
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
router.get('/api/reports', authenticateToken, requireAdmin, getAllReports);

/**
 * @swagger
 * /api/reports/pdf/{userId}:
 *   get:
 *     summary: Gera um relatório em PDF de apostas e depósitos do usuário.
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         description: ID do usuário para gerar o relatório.
 *         schema:
 *           type: string
 *       - in: query
 *         name: startDate
 *         required: false
 *         description: Data de início do período no formato YYYY-MM-DD.
 *         schema:
 *           type: string
 *       - in: query
 *         name: endDate
 *         required: false
 *         description: Data de fim do período no formato YYYY-MM-DD.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Relatório PDF gerado com sucesso.
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Parâmetros inválidos.
 *       500:
 *         description: Erro interno ao gerar o relatório.
 */
router.get('/api/reports/pdf/:userId', authenticateToken, authorizeSelfOrAdmin, generatePDFReport);

/**
 * @swagger
 * tags:
 *   name: Relatórios de Risco
 *   description: Retorna dados de apostas, depósitos, alertas e uma observação sobre o comportamento do usuário.
 */
/**
 * @swagger
 * /api/risk-report/{userId}:
 *   get:
 *     summary: Gera um relatório de risco completo para o usuário.
 *     description: Retorna dados de apostas, depósitos, alertas e uma observação sobre o comportamento do usuário.
 *     tags:
 *       - Relatórios de Risco
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do usuário para o qual o relatório será gerado.
 *     responses:
 *       200:
 *         description: Relatório de risco gerado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 userId:
 *                   type: string
 *                 totalApostado:
 *                   type: number
 *                 totalDepositado:
 *                   type: number
 *                 alertas:
 *                   type: object
 *                   properties:
 *                     baixo:
 *                       type: integer
 *                     moderado:
 *                       type: integer
 *                     alto:
 *                       type: integer
 *                 observacao:
 *                   type: string
 *       404:
 *         description: Usuário não encontrado.
 *       500:
 *         description: Erro interno do servidor.
 */
router.get("/api/risk-report/:userId", authenticateToken, authorizeSelfOrAdmin, generateRiskReport);

module.exports = router;
