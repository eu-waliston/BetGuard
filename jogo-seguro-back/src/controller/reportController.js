const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { PDFDocument, rgb } = require('pdf-lib');
const { ChartJSNodeCanvas } = require('chartjs-node-canvas');
const fs = require('fs');
// data["accounting"] = require('accounting');
const accounting = require("accounting")

const width = 600;
const height = 400;
const chartJSNodeCanvas = new ChartJSNodeCanvas({ width, height });

async function generatePDFReport(req, res) {
    const { userId } = req.params;
    const { startDate, endDate } = req.query;

    if (!userId) return res.status(400).json({ error: "Parâmetro userId obrigatório." });

    try {
        const filters = {
            where: { userId }
        };

        // Se tiver período, aplica filtro
        if (startDate && endDate) {
            filters.where.timestamp = {
                gte: new Date(startDate),
                lte: new Date(endDate)
            };
        }

        // Buscar dados filtrados
        const deposits = await prisma.deposito.findMany(filters);
        const bets = await prisma.aposta.findMany(filters);
        const alerts = await prisma.alerta.findMany(filters);
        const questionarios = await prisma.questionario.findMany(filters);


        // Gera gráfico de Apostas
        const betsChart = await chartJSNodeCanvas.renderToBuffer({
            type: 'line',
            data: {
                labels: bets.map((b, idx) => `Aposta ${idx + 1}`),
                datasets: [{
                    label: 'Valor das Apostas',
                    data: bets.map(b => b.value),
                    borderColor: 'rgba(255, 99, 132, 1)',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    fill: true,
                    tension: 0.4
                }]
            }
        });

        // Gera gráfico de Depósitos
        const depositsChart = await chartJSNodeCanvas.renderToBuffer({
            type: 'bar',
            data: {
                labels: deposits.map((d, idx) => `Depósito ${idx + 1}`),
                datasets: [{
                    label: 'Valor dos Depósitos',
                    data: deposits.map(d => d.value),
                    backgroundColor: 'rgba(54, 162, 235, 0.6)'
                }]
            }
        });

        // Criar PDF
        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage([800, 1600]);

        page.drawText('Relatório de Atividades - Jogo Seguro IA', { x: 50, y: 1550, size: 24, color: rgb(0, 0.2, 0.6) });
        page.drawText(`Usuário: ${userId}`, { x: 50, y: 1500, size: 16 });

        if (startDate && endDate) {
            page.drawText(`Período: ${startDate} até ${endDate}`, { x: 50, y: 1460, size: 14 });
        }

        page.drawText(`Total de Depósitos: ${deposits.length}`, { x: 50, y: 1420, size: 14 });
        page.drawText(`Total de Apostas: ${bets.length}`, { x: 50, y: 1390, size: 14 });
        page.drawText(`Total de Alertas: ${alerts.length}`, { x: 50, y: 1360, size: 14 });

        // Gráfico de Apostas
        const betsImage = await pdfDoc.embedPng(betsChart);
        page.drawImage(betsImage, {
            x: 50,
            y: 900,
            width: 600,
            height: 300,
        });

        page.drawText("Gráfico de Apostas", { x: 50, y: 1220, size: 16 });

        // Gráfico de Depósitos
        const depositsImage = await pdfDoc.embedPng(depositsChart);
        page.drawImage(depositsImage, {
            x: 50,
            y: 450,
            width: 600,
            height: 300,
        });

        page.drawText("Gráfico de Depósitos", { x: 50, y: 770, size: 16 });questionarios
        page.drawText(`Depositos`, { x: 50, y: 380, size: 16 });
        let depositos = deposits.map((item) => {
            return `${accounting.formatMoney(item.value, "R$")}\n`;
        })
        page.drawText(`${depositos}`, { x: 50, y: 350, size: 16 });


        page.drawText(`Apostas:`, { x: 50, y: 250, size: 16 });

        let apostas = bets.map(b => `${accounting.formatMoney(b.value, "R$")}\n`)

        page.drawText(`${apostas}`, { x: 50, y: 220, size: 16 });


        page.drawText(`Questionários:`, { x: 50, y: 120, size: 16 });
        let respoastas = questionarios.map(b =>( b.value))
        page.drawText(`${respoastas}`, { x: 50, y: 100, size: 16 });

        // Exportar PDF
        const pdfBytes = await pdfDoc.save();

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="relatorio_${userId}.pdf"`);
        res.send(pdfBytes);

    } catch (error) {
        console.error("Erro ao gerar relatório:", error);
        res.status(500).json({ error: "Erro interno ao gerar relatório." });
    }
}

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
    getAllReports,
    generatePDFReport
};
