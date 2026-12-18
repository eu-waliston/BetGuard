const { PrismaClient } = require("@prisma/client");
const { v4: uuidv4 } = require("uuid");
const prisma = new PrismaClient();

/**
 * Cria uma API Key vinculada a um usuário
 * @route POST /api/apikeys
 * @body { userId, role, days }
 */
async function createApiKey(req, res) {
    const { days } = req.body;
    const userId = req.user.role === 'admin' ? Number(req.body.userId) : Number(req.user.userId);
    const role = req.user.role === 'admin' ? req.body.role : 'user';

    if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(400).json({ error: "Parâmetro 'userId' é obrigatório." });
    }

    if (!role || typeof role !== "string") {
        return res.status(400).json({ error: "Parâmetro 'role' é obrigatório e deve ser uma string." });
    }

    if (!days || isNaN(days) || days <= 0) {
        return res.status(400).json({ error: "Parâmetro 'days' é obrigatório e deve ser um número maior que 0." });
    }

    const key = uuidv4();
    const expiresAt = new Date(Date.now() + Number(days) * 24 * 60 * 60 * 1000);

    try {

        const apiKey = await prisma.apiKey.create({
            data: {
                key,
                role,
                expiresAt,
                userId
            }
        });

        return res.status(201).json({
            message: "Chave criada com sucesso.",
            data: {
                key: apiKey.key,
                expiresAt: apiKey.expiresAt,
                role: apiKey.role,
                userId: apiKey.userId
            }
        });
    } catch (error) {
        console.error("Erro ao gerar chave:", error);
        return res.status(500).json({ error: "Erro interno ao criar a chave de API." });
    }
}

async function getApiKeyByUserId(req, res) {
    const userId = Number(req.params.id);

    try {
        const keyData = await prisma.apiKey.findFirst({
            where: { userId: Number(userId) },
            select: { id: true, key: true, role: true, expiresAt: true, isActive: true, createdAt: true, userId: true, user: { select: { id: true, username: true, email: true, role: true } } }
        });

        if (!keyData) {
            return res.status(404).send({ message: 'API key not found for this user.' });
        }

        res.status(200).send(keyData);
    } catch (error) {
        console.error(error);
        res.status(500).send({ message: 'Internal server error.' });
    }
}


module.exports = { createApiKey , getApiKeyByUserId};
