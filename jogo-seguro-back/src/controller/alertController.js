// src/controller/alertController.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getAlertsByUserId = async (req, res) => {
  const userId = parseInt(req.params.userId);

  if (!userId) {
    return res.status(400).json({ error: "User ID inválido." });
  }

  try {
    const alerts = await prisma.alert.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    res.json(alerts);
  } catch (error) {
    console.error("Erro ao buscar alertas:", error);
    res.status(500).json({ error: "Erro interno ao buscar alertas." });
  }
};
