// const { PrismaClient } = require("@prisma/client");
// const { v4: uuidv4 } = require("uuid");
// const prisma = new PrismaClient();

// async function createApiKey(req, res) {
//     const { role, days } = req.body;

//     if (!role || !days) {
//         return res.status(400).json({ error: "Parâmetros 'role' e 'days' são obrigatórios" });
//     }

//     const key = uuidv4();
//     const expiresAt = new Date(Date.now() + Number(days) * 24 * 60 * 60 * 1000);

//     try {
//         const apiKey = await prisma.apiKey.create({
//             data: { key, role, expiresAt }
//         });

//         return res.status(201).json({
//             message: "Chave criada com sucesso",
//             key: apiKey.key,
//             expiresAt: apiKey.expiresAt,
//             role: apiKey.role
//         });
//     } catch (error) {
//         console.error("Erro ao gerar chave:", error);
//         return res.status(500).json({ error: "Erro ao criar chave de API" });
//     }
// }

// module.exports = { createApiKey };

const { PrismaClient } = require("@prisma/client");
const { v4: uuidv4 } = require("uuid");
const prisma = new PrismaClient();

async function createApiKey(req, res) {
    const { role, days } = req.body;

    // Validação dos parâmetros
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
            data: { key, role, expiresAt }
        });

        return res.status(201).json({
            message: "Chave criada com sucesso.",
            data: {
                key: apiKey.key,
                expiresAt: apiKey.expiresAt,
                role: apiKey.role
            }
        });
    } catch (error) {
        console.error("Erro ao gerar chave:", error);
        return res.status(500).json({ error: "Erro interno ao criar a chave de API." });
    }
}

module.exports = { createApiKey };
