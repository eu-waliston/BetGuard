const express = require("express");
const bcrypt = require("bcrypt");
const { PrismaClient } = require("@prisma/client");
const { authenticateToken, requireAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();
const prisma = new PrismaClient();
const publicUserFields = { id: true, username: true, email: true, role: true };

function validRole(role) {
  return role === "admin" || role === "user";
}

router.get("/api/users", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: publicUserFields,
      orderBy: { id: "asc" },
    });
    return res.status(200).json(users);
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    return res.status(500).json({ error: "Erro interno ao buscar usuários." });
  }
});

router.post("/api/users", authenticateToken, requireAdmin, async (req, res) => {
  const { username, email, password, role = "user" } = req.body;
  if (!username?.trim() || !email?.trim() || !password || password.length < 8 || !validRole(role)) {
    return res.status(400).json({ error: "Informe usuário, e-mail, senha com ao menos 8 caracteres e um papel válido." });
  }

  try {
    const existing = await prisma.user.findFirst({ where: { OR: [{ username: username.trim() }, { email: email.trim().toLowerCase() }] } });
    if (existing) return res.status(409).json({ error: "Usuário ou e-mail já cadastrado." });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { username: username.trim(), email: email.trim().toLowerCase(), password: hashedPassword, role },
      select: publicUserFields,
    });
    return res.status(201).json(user);
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    return res.status(500).json({ error: "Erro interno ao criar usuário." });
  }
});

router.put("/api/users/:id", authenticateToken, requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  const { username, email, password, role } = req.body;
  if (!Number.isInteger(id) || id <= 0 || !username?.trim() || !email?.trim() || (role !== undefined && !validRole(role)) || (password && password.length < 8)) {
    return res.status(400).json({ error: "Dados inválidos para atualização." });
  }

  try {
    const existing = await prisma.user.findFirst({
      where: { id: { not: id }, OR: [{ username: username.trim() }, { email: email.trim().toLowerCase() }] },
    });
    if (existing) return res.status(409).json({ error: "Usuário ou e-mail já utilizado por outra conta." });

    const data = { username: username.trim(), email: email.trim().toLowerCase() };
    if (role) data.role = role;
    if (password) data.password = await bcrypt.hash(password, 10);

    const user = await prisma.user.update({ where: { id }, data, select: publicUserFields });
    return res.status(200).json(user);
  } catch (error) {
    if (error.code === "P2025") return res.status(404).json({ error: "Usuário não encontrado." });
    console.error("Erro ao atualizar usuário:", error);
    return res.status(500).json({ error: "Erro interno ao atualizar usuário." });
  }
});

router.delete("/api/users/:id", authenticateToken, requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: "ID inválido." });
  if (id === Number(req.user.userId)) return res.status(400).json({ error: "Não é permitido excluir a própria conta administrativa." });

  try {
    const user = await prisma.user.findUnique({ where: { id }, select: { id: true } });
    if (!user) return res.status(404).json({ error: "Usuário não encontrado." });

    const [keys, logs, deposits, bets, alerts, questionnaires, reports] = await Promise.all([
      prisma.apiKey.count({ where: { userId: id } }),
      prisma.requestLog.count({ where: { userId: id } }),
      prisma.deposito.count({ where: { userId: String(id) } }),
      prisma.aposta.count({ where: { userId: String(id) } }),
      prisma.alerta.count({ where: { userId: String(id) } }),
      prisma.questionario.count({ where: { userId: String(id) } }),
      prisma.relatorio.count({ where: { userId: String(id) } }),
    ]);
    if (keys + logs + deposits + bets + alerts + questionnaires + reports > 0) {
      return res.status(409).json({ error: "Este usuário possui histórico associado e não pode ser excluído para preservar a integridade dos dados." });
    }

    await prisma.user.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    console.error("Erro ao excluir usuário:", error);
    return res.status(500).json({ error: "Erro interno ao excluir usuário." });
  }
});

module.exports = router;
