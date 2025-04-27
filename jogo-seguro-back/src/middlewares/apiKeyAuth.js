const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// /**
//  * Middleware de autenticação por API Key.
//  * Verifica se a chave de API é válida, se está ativa, se não expirou e se o papel do usuário tem permissão para a rota.
//  * @param {string[]} rolesPermitidas - papéis permitidos para acessar a rota.
//  */
// async function apiKeyAuth(rolesPermitidas = ["admin", "cliente", "teste"]) {
//     return async (req, res, next) => {
//         const apiKey = req.headers['x-api-key']?.toLowerCase();

//         if (!apiKey) {
//             return res.status(401).json({ error: "API Key obrigatória no header (x-api-key)" });
//         }

//         try {
//             const keyData = await prisma.apiKey.findUnique({
//                 where: { key: apiKey }
//             });

//             if (!keyData) {
//                 return res.status(403).json({ error: "API Key inválida" });
//             }

//             if (!keyData.isActive) {
//                 return res.status(403).json({ error: "API Key desativada" });
//             }

//             if (new Date() > keyData.expiresAt) {
//                 return res.status(403).json({ error: "API Key expirada" });
//             }

//             if (rolesPermitidas.length && !rolesPermitidas.includes(keyData.role)) {
//                 return res.status(403).json({ error: "Permissão insuficiente para essa rota" });
//             }

//             // Chave válida - salvar os dados no request
//             req.apiKey = keyData;
//             next();
//         } catch (err) {
//             console.error("Erro no middleware API Key:", err.message || err);
//             res.status(500).json({ error: "Erro interno no servidor ao validar a API Key", details: err.message || err });
//         }
//     };
// }

// module.exports = apiKeyAuth;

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
