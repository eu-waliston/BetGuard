if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET não configurado. Defina a variável no arquivo .env.");
module.exports = { secret: process.env.JWT_SECRET, expiresIn: process.env.JWT_EXPIRES_IN || "1h" };
