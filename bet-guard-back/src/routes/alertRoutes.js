const express = require('express');
const router = express.Router();
const alertController = require('../controller/alertController');
const { authenticateToken, authorizeSelfOrAdmin } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /api/alerts/{userId}:
 *   get:
 *     summary: Retorna todos os alertas de um jogador
 *     tags:
 *       - Alertas
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Lista de alertas do usuário
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   message:
 *                     type: string
 *                   level:
 *                     type: string
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                   userId:
 *                     type: integer
 *       400:
 *         description: Requisição inválida
 *       500:
 *         description: Erro interno no servidor
 */
router.get('/alerts/:userId', authenticateToken, authorizeSelfOrAdmin, alertController.getAlertsByUserId);

module.exports = router;
