const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');
const { PrismaClient } = require('@prisma/client');
const fsSync = require('fs'); // Para usar existsSync

const prisma = new PrismaClient();

/**
 * @swagger
 * /api/requests/{userId}:
 *   get:
 *     summary: Buscar logs de requisições de um usuário
 *     description: Retorna os logs do banco de dados. Se nenhum for encontrado, retorna logs do arquivo local.
 *     tags:
 *       - Logs
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Logs retornados com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 source:
 *                   type: string
 *                   example: database
 *                 logs:
 *                   type: array
 *                   items:
 *                     type: object
 *                     additionalProperties: true
 *       400:
 *         description: ID inválido
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: ID de usuário inválido.
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Erro interno ao buscar requisições
 */
router.get('/api/requests/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    const logs = await prisma.requestLog.findMany({
      where: {
        userId: parseInt(userId),
      },
      orderBy: {
        timestamp: 'desc',
      },
    });

    if (!logs.length) {
      const logFilePath = path.join(__dirname, '..', '..', 'logs', 'combined.log');
      try {
        const rawData = await fs.readFile(logFilePath, 'utf8');
        const count = rawData
          .split('\n')
          .filter(line => line.includes(`/api/`) && line.includes(`/${userId}`))
          .length;

        return res.json({ source: 'file', count });
      } catch (err) {
        return res.status(500).json({ error: 'Erro ao ler logs do arquivo.' });
      }
    }

    return res.json({ source: 'database', count: logs.length });
  } catch (error) {
    console.error('Erro ao buscar requisições do usuário:', error);
    return res.status(500).json({ error: 'Erro interno ao buscar requisições' });
  }
});




module.exports = router;
