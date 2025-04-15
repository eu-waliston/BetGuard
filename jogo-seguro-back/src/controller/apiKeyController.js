const { PrismaClient } = require("@prisma/client");
const { v4: uuidv4 } = require("uuid");
const prisma = new PrismaClient();

async function createApiKey(req, res) {
    const { role = "cliente", days = 30 } = req.body;

    const key = uuidv4();
    const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

    try {
        const apiKey = await prisma.apiKey.create({
            data: { key, role, expiresAt }
        });

        return res.status(201).json({
            message: "Chave criada com sucesso",
            key: apiKey.key,
            expiresAt: apiKey.expiresAt,
            role: apiKey.role
        });
    } catch (error) {
        console.error("Erro ao gerar chave:", error);
        return res.status(500).json({ error: "Erro ao criar chave de API" });
    }
}

module.exports = { createApiKey };
