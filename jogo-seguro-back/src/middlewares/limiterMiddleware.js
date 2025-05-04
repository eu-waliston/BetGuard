const rateLimit = require('express-rate-limit');

const limiterMiddleware = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 1000, // Limite de 1000 requisições por IP
  message: "Muitas requisições. Tente novamente mais tarde."
});

module.exports = limiterMiddleware
