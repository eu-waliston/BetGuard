const express = require("express");
const router = express.Router();
const { createApiKey, getApiKeyByUserId } = require("../controller/apiKeyController");

const prisma = require('../services/prismaService');
const { authenticateToken, requireAdmin, authorizeSelfOrAdmin } = require('../middlewares/authMiddleware');
const nodemailer = require("nodemailer");
const { requestKeyLimiter } = require('../middlewares/rateLimiterMiddleware');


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
router.post("/api/keygen", authenticateToken, createApiKey);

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
router.get("/api/keygen/:id", authenticateToken, authorizeSelfOrAdmin, getApiKeyByUserId)

/**
 * @swagger
 * /api/keys:
 *   get:
 *     summary: Retorna todas as chaves de API já geradas
 *     tags:
 *       - API Keys
 *     responses:
 *       200:
 *         description: Lista de chaves de API
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   key:
 *                     type: string
 *                   role:
 *                     type: string
 *                   expiresAt:
 *                     type: string
 *                     format: date-time
 *                   isActive:
 *                     type: boolean
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                   userId:
 *                     type: integer
 *       500:
 *         description: Erro interno ao buscar as chaves
 */
router.get('/api/keys', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const keys = await prisma.apiKey.findMany({
            select: {
                id: true,
                key: true,
                role: true,
                expiresAt: true,
                isActive: true,
                createdAt: true,
                userId: true,
            },
        });

        res.status(200).json(keys);
    } catch (error) {
        console.error('Erro ao buscar chaves:', error);
        res.status(500).json({ error: 'Erro interno ao buscar chaves' });
    }
});

router.post("/api/request-key", authenticateToken, requestKeyLimiter, async (req, res) => {
    const adminEmail = process.env.ADMIN_DEST_EMAIL || process.env.ADMIN_EMAIL;
    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASS || !adminEmail) {
        return res.status(503).json({ error: "Solicitação por e-mail indisponível: configure ADMIN_EMAIL, ADMIN_PASS e ADMIN_DEST_EMAIL." });
    }
    try {
        const user = await prisma.user.findUnique({
            where: { id: Number(req.user.userId) },
            select: { id: true, username: true, email: true },
        });
        if (!user) return res.status(404).json({ error: "Usuário não encontrado." });
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: { user: process.env.ADMIN_EMAIL, pass: process.env.ADMIN_PASS },
        });
        await transporter.sendMail({
            from: process.env.ADMIN_EMAIL,
            to: adminEmail,
            subject: "Solicitação de API Key - Jogo Seguro AI",
            text: "O usuário " + user.username + " (ID " + user.id + ", " + user.email + ") solicitou uma nova API Key.",
        });
        return res.status(202).json({ message: "Solicitação enviada ao administrador." });
    } catch (error) {
        console.error("Erro ao enviar solicitação de API Key:", error);
        return res.status(502).json({ error: "Não foi possível enviar a solicitação por e-mail." });
    }
});

router.patch("/api/keys/:id/status", authenticateToken, requireAdmin, async (req, res) => {
    const { isActive } = req.body;
    if (typeof isActive !== "boolean") return res.status(400).json({ error: "Informe isActive como booleano." });
    try {
        const updated = await prisma.apiKey.update({
            where: { id: req.params.id },
            data: { isActive },
            select: { id: true, isActive: true, userId: true },
        });
        return res.status(200).json(updated);
    } catch (error) {
        if (error.code === "P2025") return res.status(404).json({ error: "API Key não encontrada." });
        console.error("Erro ao atualizar API Key:", error);
        return res.status(500).json({ error: "Erro interno ao atualizar API Key." });
    }
});

module.exports = router;
