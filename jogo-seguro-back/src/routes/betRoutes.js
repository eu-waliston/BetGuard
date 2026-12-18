const express = require('express');
const router = express.Router();
const { getBetsByUser } = require('../controller/betController');
const { authenticateToken, authorizeSelfOrAdmin } = require('../middlewares/authMiddleware');


/**
 * @swagger
 * /api/bets/{userId}:
 *   get:
 *     summary: Retorna todas as apostas de um usuário
 *     tags: [Apostas]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Lista de apostas retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 bets:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       userId:
 *                         type: string
 *                       value:
 *                         type: number
 *                       timestamp:
 *                         type: string
 *                         format: date-time
 *       404:
 *         description: Nenhuma aposta encontrada
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/api/bets/:userId', authenticateToken, authorizeSelfOrAdmin, getBetsByUser);

module.exports = router;
