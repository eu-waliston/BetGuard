const express = require('express');
const router = express.Router();
const sessionController = require('../controller/sessionController');
const { authenticateToken, authorizeSelfOrAdmin } = require('../middlewares/authMiddleware');




/**
 * @swagger
 * tags:
 *   name: Session
 *   description: Endpoints de gerenciamento de sessão
 */

/**
 * @swagger
 * /api/session/start:
 *   post:
 *     summary: Inicia uma nova sessão de usuário
 *     tags: [Session]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 description: ID do usuário que inicia a sessão
 *                 example: "abc123"
 *     responses:
 *       201:
 *         description: Sessão iniciada com sucesso
 *       500:
 *         description: Erro interno do servidor
 */
router.post('/api/session/start', authenticateToken, sessionController.startSession);

/**
 * @swagger
 * /{userId}/api/session/ping:
 *   get:
 *     summary: Obtém o tempo total da sessão de um usuário
 *     tags: [Session]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Tempo total da sessão retornado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalTime:
 *                   type: string
 *                   description: Tempo total da sessão em formato de string
 *                   example: "00:45:12"
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/:userId/api/session/ping', authenticateToken, authorizeSelfOrAdmin, sessionController.getTotalSessionTime);

module.exports = router;



