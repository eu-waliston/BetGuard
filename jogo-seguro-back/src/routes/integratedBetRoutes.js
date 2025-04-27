const express = require('express');
const router = express.Router();
const { integratedBetHandler } = require('../controller/integratedBetController');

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
 *               betValue:
 *                 type: number
 *     responses:
 *       201:
 *         description: Aposta registrada e questionário retornado.
 *       400:
 *         description: Erro de validação ou saldo insuficiente.
 */
router.post('/api/integrated-bet', integratedBetHandler);

module.exports = router;
