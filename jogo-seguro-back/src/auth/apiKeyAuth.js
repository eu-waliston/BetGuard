const {PrismaClient} = require("@prisma/client");
const prisma = new PrismaClient();

async function apiKeyAuth(rolesPermitidas = ["admin", "cliente", "teste"]) {
    return async (req, res, next) => {
        const apiKey = req.headers['x-api-key'];

        if (!apiKey) {
            return res.status(401).json({error: 'API Key obrigatória no header (x-api-key)'});
        }

        try {
            const keyData = await prisma.apiKey.findUnique({where: {key: apiKey}});

            if (!keyData || !keyData.isActive) {
                return res.status(403).json({error: 'Chave inválida ou desativada'});
            }

            if (new Date() > keyData.expiresAt) {
                return res.status(403).json({error: 'API Key expirada'});
            }

            if (rolesPermitidas.length > 0 && !rolesPermitidas.includes(keyData.role)) {
                return res.status(403).json({error: 'Permissão insuficiente para essa rota'});
            }

            req.apiKey = keyData;
            next();
        } catch (err) {
            console.error("Erro no middleware API Key:", err);
            res.status(500).json({error: "Erro interno do servidor"});
        }
    };
}

module.exports = apiKeyAuth;
