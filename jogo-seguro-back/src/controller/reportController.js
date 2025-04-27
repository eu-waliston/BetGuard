const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { PDFDocument, rgb } = require('pdf-lib');
const { ChartJSNodeCanvas } = require('chartjs-node-canvas');
const fs = require('fs');
const accounting = require("accounting")

const chartJSNodeCanvas = new ChartJSNodeCanvas({ width: 800, height: 600 });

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

        // Gráfico de Apostas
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

        // Gráfico de Depósitos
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

        // Gráfico de Alertas
        const alertsChart = await chartJSNodeCanvas.renderToBuffer({
            type: 'pie',
            data: {
                labels: ['Baixo', 'Moderado', 'Alto'],
                datasets: [{
                    label: 'Alertas',
                    data: [
                        alerts.filter(a => a.type === "baixo").length,
                        alerts.filter(a => a.type === "moderado").length,
                        alerts.filter(a => a.type === "alto").length,
                    ],
                    backgroundColor: [
                        'rgba(34,197,94,0.6)',   // verde
                        'rgba(234,179,8,0.6)',   // amarelo
                        'rgba(239,68,68,0.6)'    // vermelho
                    ],
                    borderColor: ['white', 'white', 'white'],
                    borderWidth: 2
                }]
            },
            options: {
                plugins: {
                    legend: {
                        position: 'right', // 🟰 Legenda ao lado
                        labels: {
                            font: {
                                size: 25, // 🖌️ Aumenta fonte
                            }
                        }
                    }
                }
            }
        });

        // Criar PDF
        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage([800, 2500]);
        let cursor = 2400;

        // Cabeçalho
        page.drawText('Relatório de Atividades - Jogo Seguro IA', { x: 50, y: cursor, size: 24, color: rgb(0, 0.2, 0.6) });
        cursor -= 50;
        page.drawText(`Usuário: ${userId}`, { x: 50, y: cursor, size: 16 });

        if (startDate && endDate) {
            cursor -= 30;
            page.drawText(`Período: ${startDate} até ${endDate}`, { x: 50, y: cursor, size: 14 });
        }

        cursor -= 40;
        page.drawText(`Total de Depósitos: ${deposits.length}`, { x: 50, y: cursor, size: 14 });
        cursor -= 20;
        page.drawText(`Total de Apostas: ${bets.length}`, { x: 50, y: cursor, size: 14 });
        cursor -= 20;
        page.drawText(`Total de Alertas: ${alerts.length}`, { x: 50, y: cursor, size: 14 });

        // Gráfico de Apostas
        cursor -= 80;
        const betsImage = await pdfDoc.embedPng(betsChart);
        page.drawImage(betsImage, { x: 50, y: cursor - 300, width: 600, height: 300 });
        page.drawText("Gráfico de Apostas", { x: 50, y: cursor, size: 16 });
        cursor -= 350;

        // Gráfico de Depósitos
        const depositsImage = await pdfDoc.embedPng(depositsChart);
        page.drawImage(depositsImage, { x: 50, y: cursor - 300, width: 600, height: 300 });
        page.drawText("Gráfico de Depósitos", { x: 50, y: cursor, size: 16 });
        cursor -= 350;

        // Gráfico de Alertas
        const alertsImage = await pdfDoc.embedPng(alertsChart);
        page.drawImage(alertsImage, { x: 50, y: cursor - 300, width: 450, height: 250 });
        page.drawText("Gráfico de Alertas (Ludopatia)", { x: 50, y: cursor, size: 16 });
        cursor -= 350;

        // Perguntas e Respostas
        page.drawText("Questionários:", { x: 50, y: cursor, size: 18 });
        cursor -= 30;

        for (const q of questionarios) {
            const respostas = JSON.parse(q.responses);
        
            for (const item of respostas) {
                const pergunta = item.question;
                const respostaStr = String(item.answer);
                const isAlerta = respostaStr.toLowerCase() === 'sim';
        
                const texto = isAlerta
                    ? `${pergunta}: ${respostaStr}`
                    : `${pergunta}: ${respostaStr}`;
        
                page.drawText(texto, {
                    x: 50,
                    y: cursor,
                    size: isAlerta ? 16 : 14,
                    color: isAlerta ? rgb(0, 1, 0) : rgb(0, 0, 0)
                });
        
                cursor -= 20;
            }
        
            cursor -= 10;
        }

        // Lista de Depósitos
        cursor -= 30;
        page.drawText("Valores de Depósitos:", { x: 50, y: cursor, size: 18 });
        cursor -= 30;
        for (const d of deposits) {
            page.drawText(`- ${accounting.formatMoney(d.value, "R$")}`, { x: 50, y: cursor, size: 14 });
            cursor -= 20;
        }

        // Lista de Apostas
        cursor -= 30;
        page.drawText("Valores de Apostas:", { x: 50, y: cursor, size: 18 });
        cursor -= 30;
        for (const b of bets) {
            page.drawText(`- ${accounting.formatMoney(b.value, "R$")}`, { x: 50, y: cursor, size: 14 });
            cursor -= 20;
        }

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
