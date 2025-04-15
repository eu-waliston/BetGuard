
module.exports = {
    secret: process.env.JWT_SECRET || "super_secret_key", // Mantenha isso seguro
    expiresIn: "1h" // Tempo de expiração do token
  };
  