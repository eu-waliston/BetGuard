const express = require('express');
const router = express.Router();
const { integratedBetHandler } = require('../controller/integratedBetController');
const { authenticateToken } = require('../middlewares/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Apostas Integradas
 *   description: Rotas para registrar uma aposta, atualiza depósitos e retorna questionário
 */

/**
 * @swagger
 * /api/integrated-bet:
 *   post:
 *     summary: Registra uma aposta, atualiza depósitos e retorna questionário
 *     tags: [Apostas Integradas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - betValue
 *             properties:
 *               userId:
 *                 type: string
 *                 description: ID do usuário
 *                 example: "1"
 *               betValue:
 *                 type: number
 *                 description: Valor da Aposta
 *                 example: 100.50
 *     responses:
 *       201:
 *         description: Aposta registrada e questionário retornado.
 *       400:
 *         description: Erro de validação ou saldo insuficiente.
 */
router.post('/api/integrated-bet', authenticateToken, integratedBetHandler);

module.exports = router;
