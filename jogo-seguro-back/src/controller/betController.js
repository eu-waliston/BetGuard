const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function getBetsByUser(req, res) {
  const { userId } = req.params;

  try {
    const bets = await prisma.aposta.findMany({
      where: { userId: userId },
      orderBy: { timestamp: 'desc' }
    });

    if (!bets.length) {
      return res.status(404).json({ message: "Nenhuma aposta encontrada para este usuário." });
    }

    res.status(200).json({ bets });
  } catch (error) {
    console.error('Erro ao buscar apostas:', error);
    res.status(500).json({ error: 'Erro interno ao buscar apostas.' });
  }
}

module.exports = { getBetsByUser };
