const express = require('express');
const router = express.Router();
const { createDeposit, getAllDeposits } = require('../controller/depositController');


/**
 * @swagger
 * tags:
 *   name: Deposits
 *   description: Rotas para registrar e obter depósitos
 */

/**
 * @swagger
 * /api/submit-deposit:
 *   post:
 *     summary: Registra um novo depósito
 *     tags: [Deposits]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               value:
 *                 type: number
 *                 description: Valor do depósito
 *                 example: 100.50
 *               userID:
 *                  type: String
 *                  description: ID do usuário
 *                  example: "1"
 *     responses:
 *       201:
 *         description: Depósito registrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Depósito registrado com sucesso!
 *                 deposit:
 *                   type: object
 *                   description: Dados do depósito criado
 *       400:
 *         description: O valor do depósito é obrigatório
 *       500:
 *         description: Erro interno do servidor
 */
router.post('/api/submit-deposit', async (req, res) => {
    try {
        const { userId, value } = req.body;
        if (!userId || !value) {
            return res.status(400).json({ error: 'userId e valor do depósito são obrigatórios.' });
        }

        const deposit = await createDeposit(userId, value);
        res.status(201).json({ message: 'Depósito registrado com sucesso!', deposit });
    } catch (error) {
        console.error('Erro ao registrar depósito:', error);
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
});

/**
 * @swagger
 * /api/get-all-deposits:
 *   get:
 *     summary: Retorna todos os depósitos registrados
 *     tags: [Deposits]
 *     responses:
 *       200:
 *         description: Lista de todos os depósitos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: ID do depósito
 *                     example: "12345"
 *                   value:
 *                     type: number
 *                     description: Valor do depósito
 *                     example: 100.50
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: Data e hora do registro
 *                     example: "2025-04-02T12:00:00Z"
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/api/get-all-deposits', async (req, res) => {
    try {
        const deposits = await getAllDeposits();
        res.status(200).json(deposits);
    } catch (error) {
        console.error('Erro ao obter depósitos:', error);
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
});

module.exports = router;
