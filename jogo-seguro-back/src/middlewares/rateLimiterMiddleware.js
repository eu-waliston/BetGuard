const rateLimit = require("express-rate-limit")

// Limite de tentativas de login (por IP)
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 5, // Máximo de 5 tentativas
    message: {
        message: 'Muitas tentativas de login. Tente novamente após 15 minutos.'
    },
    standardHeaders: true, // Retorna informações de limite no cabeçalho
    legacyHeaders: false,  // Desativa cabeçalhos obsoletos
});

// Limite de requisições gerais para toda a API
const requestKeyLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000,
    max: 3,
    message: "Limite diário de solicitações de API Key atingido.",
});

const generalLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minuto
    max: 1000, // Máximo de 1000 requisições por minuto
    message: {
        message: 'Muitas requisições. Tente novamente mais tarde.'
    },
    standardHeaders: true,
    legacyHeaders: false,
});

module.exports = {
    loginLimiter,
    generalLimiter,
    requestKeyLimiter,
}
