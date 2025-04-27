const express = require("express");
const router = express.Router();
const { createApiKey } = require("../controller/apiKeyController");
/**
 * @swagger
 * tags:
 *   name: API Key
 *   description: Rotas para geração chaves de uso da API
 */

/**
 * @swagger
 * /api/keygen:
 *   post:
 *     summary: Gera uma nova chave de API
 *     description: Cria uma chave de API com uma função (admin, cliente ou teste) e um tempo de expiração (padrão 30 dias).
 *     tags:
 *       - API Key
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               role:
 *                 type: string
 *                 description: Papel da chave (admin, cliente ou teste)
 *                 example: cliente
 *               days:
 *                 type: integer
 *                 description: Quantidade de dias para expiração
 *                 example: 30
 *     responses:
 *       201:
 *         description: Chave criada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 key:
 *                   type: string
 *                 expiresAt:
 *                   type: string
 *                   format: date-time
 *                 role:
 *                   type: string
 *       500:
 *         description: Erro interno ao gerar a chave
 */
router.post("/api/keygen", createApiKey);

module.exports = router;
