const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();


async function apiKeyAuth(rolesPermitidas = ["admin", "cliente", "teste"]) {
    return async (req, res, next) => {
        const apiKeyHeader = req.headers['x-api-key'];

        if (!apiKeyHeader) {
            return res.status(401).json({ error: "API Key obrigatória no header (x-api-key)" });
        }

        const apiKey = apiKeyHeader.toLowerCase();

        try {
            const keyData = await prisma.apiKey.findUnique({
                where: { key: apiKey }
            });

            if (!keyData) {
                return res.status(403).json({ error: "API Key inválida" });
            }

            if (!keyData.isActive) {
                return res.status(403).json({ error: "API Key desativada" });
            }

            if (new Date() > keyData.expiresAt) {
                return res.status(403).json({ error: "API Key expirada" });
            }

            if (rolesPermitidas.length && !rolesPermitidas.includes(keyData.role)) {
                return res.status(403).json({ error: "Permissão insuficiente para essa rota" });
            }

            req.apiKey = keyData;
            next();
        } catch (err) {
            console.error("Erro no middleware API Key:", err.message || err);
            res.status(500).json({ error: "Erro interno ao validar API Key", details: err.message || err });
        }
    };
}

module.exports = apiKeyAuth;
