const express = require("express");
const router = express.Router();
const { createApiKey, getApiKeyByUserId } = require("../controller/apiKeyController");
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
 *               userId:
 *                 type: integer
 *                 description: ID do usuário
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
 *                 userId:
 *                   type: string
 *       500:
 *         description: Erro interno ao gerar a chave
 */
router.post("/api/keygen", createApiKey);


/**
 * @swagger
 * /api/keygen/{id}:
 *   get:
 *     summary: Busca uma API key pelo ID do usuário
 *     description: Retorna a chave de API associada a um usuário específico.
 *     tags:
 *       - API Key
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do usuário
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Sucesso. Retorna os dados da chave de API.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 key:
 *                   type: string
 *                 userId:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *       404:
 *         description: API key não encontrada para esse usuário.
 *       500:
 *         description: Erro interno no servidor.
 */
router.get("/api/keygen/:id", getApiKeyByUserId)

module.exports = router;
