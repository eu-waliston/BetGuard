const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function apiKeyAuth(rolesPermitidas = ["admin", "cliente", "teste"]) {
    return async (req, res, next) => {
        const apiKey = req.headers['x-api-key']?.toLowerCase();
        if (!apiKey) return res.status(401).json({ error: "API Key obrigatória" });

        try {
            const keyData = await prisma.apiKey.findUnique({ where: { key: apiKey } });
            if (!keyData || !keyData.isActive || new Date() > keyData.expiresAt || !rolesPermitidas.includes(keyData.role)) {
                return res.status(403).json({ error: "API Key inválida ou sem permissão" });
            }
            req.apiKey = keyData;
            next();
        } catch (err) {
            console.error("Erro na API Key:", err);
            res.status(500).json({ error: "Erro interno" });
        }
    };
}

module.exports = apiKeyAuth;
