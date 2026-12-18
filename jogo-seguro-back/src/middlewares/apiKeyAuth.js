const prisma = require("../services/prismaService");

function apiKeyAuth(rolesPermitidas = ["admin", "cliente", "teste"]) {
  return async (req, res, next) => {
    const apiKeyHeader = req.headers["x-api-key"];
    if (!apiKeyHeader || typeof apiKeyHeader !== "string") {
      return res.status(401).json({ error: "API Key obrigatória no header (x-api-key)." });
    }

    try {
      const keyData = await prisma.apiKey.findUnique({ where: { key: apiKeyHeader.trim() } });
      if (!keyData || !keyData.isActive || keyData.expiresAt <= new Date()) {
        return res.status(403).json({ error: "API Key inválida, desativada ou expirada." });
      }
      if (rolesPermitidas.length && !rolesPermitidas.includes(keyData.role)) {
        return res.status(403).json({ error: "Permissão insuficiente para essa rota." });
      }
      req.apiKey = keyData;
      return next();
    } catch (error) {
      console.error("Erro ao validar API Key:", error);
      return res.status(500).json({ error: "Erro interno ao validar API Key." });
    }
  };
}
module.exports = apiKeyAuth;
