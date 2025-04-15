const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const generateLudopatiaReport = (req, res) => {
    const { riskLevel } = req.body;

    let message = `O risco identificado é: ${riskLevel}.`;
    if (riskLevel.toLowerCase() === "muito alto") {
        message += " Para uma consulta gratuita com um profissional de saúde, envie um e-mail para contato@jogoseguroia.com.br.";
    }

    res.status(200).json({ message });
};

const getReportsByUser = async (req, res) => {
    const { userId } = req.params;

    try {
        const reports = await prisma.relatorio.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' }
        });

        if (reports.length === 0) {
            return res.status(404).json({ message: "Nenhum relatório encontrado para este usuário." });
        }

        res.status(200).json({ reports });
    } catch (error) {
        console.error("Erro ao buscar relatórios:", error);
        res.status(500).json({ error: "Erro ao buscar relatórios." });
    }
};

// ✅ NOVO
const getAllReports = async (req, res) => {
    try {
        const allReports = await prisma.relatorio.findMany({
            orderBy: { createdAt: 'desc' }
        });

        res.status(200).json({ reports: allReports });
    } catch (error) {
        console.error("Erro ao buscar todos os relatórios:", error);
        res.status(500).json({ error: "Erro ao buscar relatórios." });
    }
};

module.exports = {
    generateLudopatiaReport,
    getReportsByUser,
    getAllReports
};
