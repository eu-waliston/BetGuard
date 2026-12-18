const jwt = require("jsonwebtoken");
const { secret } = require("../config/jwtConfig");
function authenticateToken(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token) return res.status(401).json({ message: "Autenticação necessária." });
  jwt.verify(token, secret, (error, payload) => {
    if (error || !payload?.userId || !payload?.role) return res.status(401).json({ message: "Token inválido ou expirado." });
    req.user = payload;
    next();
  });
}
function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") return res.status(403).json({ message: "Acesso restrito a administradores." });
  next();
}
function authorizeSelfOrAdmin(req, res, next) {
  const id = req.params.userId ?? req.params.id ?? req.body?.userId;
  if (req.user?.role === "admin" || (id != null && String(id) === String(req.user?.userId))) return next();
  return res.status(403).json({ message: "Você não tem permissão para acessar estes dados." });
}
module.exports = { authenticateToken, requireAdmin, authorizeSelfOrAdmin };
