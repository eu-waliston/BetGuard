const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();
const { createUser, getUserByUsername } = require("../models/userModel");
const { authenticateToken } = require("../middlewares/authMiddleware");
const { loginLimiter } = require("../middlewares/rateLimiterMiddleware");
const { secret, expiresIn } = require("../config/jwtConfig");

router.post("/api/register", async (req, res) => {
  const { username, password, email } = req.body;
  const validEmail = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  if (typeof username !== "string" || !username.trim() || typeof password !== "string" || password.length < 8 || !validEmail) {
    return res.status(400).json({ message: "Informe usuário, e-mail válido e senha com ao menos 8 caracteres." });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await createUser(username, hashedPassword, email);
    return res.status(201).json(user);
  } catch (error) {
    if (error.code === "USER_EXISTS" || error.code === "P2002") {
      return res.status(409).json({ message: "Usuário ou e-mail já cadastrado." });
    }
    console.error("Erro ao registrar usuário:", error);
    return res.status(500).json({ message: "Erro interno ao registrar usuário." });
  }
});

router.post("/api/login", loginLimiter, async (req, res) => {
  const { username, password } = req.body;
  if (typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Informe usuário e senha." });
  }

  try {
    const user = await getUserByUsername(username);
    const passwordIsValid = user && await bcrypt.compare(password, user.password);
    if (!passwordIsValid) return res.status(401).json({ message: "Usuário ou senha inválidos." });

    const token = jwt.sign({ userId: user.id, role: user.role }, secret, { expiresIn });
    return res.json({
      message: "Login bem-sucedido",
      token,
      role: user.role,
      userId: user.id,
      username: user.username,
    });
  } catch (error) {
    console.error("Erro no login:", error);
    return res.status(500).json({ message: "Erro interno ao realizar login." });
  }
});

router.get("/api/profile", authenticateToken, async (req, res) => {
  return res.json({ message: "Bem-vindo ao perfil, usuário " + req.user.userId });
});

module.exports = router;
