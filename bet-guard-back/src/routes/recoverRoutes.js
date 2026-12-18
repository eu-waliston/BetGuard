// src/routes/recoverRoutes.js
const express = require("express");
const { recoverPassword } = require("../controller/recoverController");

const router = express.Router();

/**
 * @swagger
 * /api/recover-password:
 *   post:
 *     summary: Envia uma solicitação de recuperação de senha ao administrador
 *     tags: [Recuperação de Senha]
 *     requestBody:
 *       description: E-mail do usuário solicitando a recuperação
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: usuario@exemplo.com
 *     responses:
 *       200:
 *         description: Solicitação enviada com sucesso
 *       400:
 *         description: E-mail ausente ou inválido
 *       500:
 *         description: Erro interno no servidor
 */
router.post("/api/recover-password", recoverPassword);

module.exports = router;
