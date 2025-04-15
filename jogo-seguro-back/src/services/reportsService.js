const fs = require("fs");
const path = require("path");
const { PDFDocument, StandardFonts } = require("pdf-lib");
const prisma = require("./prismaService");
const { format } = require("date-fns");

async function generateCSVReport(userId, startDate, endDate) {

    const startDateTime = startDate || new Date(new Date().setDate(new Date().getDate() - 30));
    const endDateTime = endDate || new Date();

    const alerts = await prisma.alerta.findMany({
        where: {
            userId,
            timestamp: {
                gte: startDateTime,
                lte: endDateTime,
            },
        },
    });

    const deposits = await prisma.deposito.findMany({
        where: {
            userId,
            timestamp: {
                gte: startDateTime,
                lte: endDateTime,
            },
        },
    });

    const bets = await prisma.aposta.findMany({
        where: {
            userId,
            timestamp: {
                gte: startDateTime,
                lte: endDateTime,
            },
        },
    });

    const questionnaires = await prisma.questionario.findMany({
        where: {
            userId,
            timestamp: {
                gte: startDateTime,
                lte: endDateTime,
            },
        },
    });

    const reportsDir = path.join(process.cwd(), "reports");
    if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir, { recursive: true });
    }

    const filename = path.join(reportsDir, `report_${userId}_${Date.now()}.csv`);

    const csvWriter = fs.createWriteStream(filename);

    csvWriter.write("Type,Data,Value,Timestamp\n");

    alerts.forEach((alert) => {
        csvWriter.write(`Alert,${alert.type},${alert.message},${alert.timestamp.toISOString()}\n`);
    });

    deposits.forEach((deposit) => {
        csvWriter.write(`Deposit,${deposit.userId},${deposit.value},${deposit.timestamp.toISOString()}\n`);
    });

    bets.forEach((bet) => {
        csvWriter.write(`Bet,${bet.userId},${bet.value},${bet.timestamp.toISOString()}\n`);
    });

    questionnaires.forEach((q) => {
        csvWriter.write(`Questionnaire,${q.userId},${q.responses},${q.timestamp.toISOString()}\n`);
    });

    csvWriter.end();

    return filename;
}

async function generatePDFReport(userId, startDate, endDate) {

    const startDateTime = startDate || new Date(new Date().setDate(new Date().getDate() - 30));
    const endDateTime = endDate || new Date();

    const alerts = await prisma.alerta.findMany({
        where: {
            userId,
            timestamp: {
                gte: startDateTime,
                lte: endDateTime,
            },
        },
    });

    const deposits = await prisma.deposito.findMany({
        where: {
            userId,
            timestamp: {
                gte: startDateTime,
                lte: endDateTime,
            },
        },
    });

    const bets = await prisma.aposta.findMany({
        where: {
            userId,
            timestamp: {
                gte: startDateTime,
                lte: endDateTime,
            },
        },
    });

    const pdfDoc = await PDFDocument.create();
    const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman);
    const timesBoldFont = await pdfDoc.embedFont(StandardFonts.TimesBold);

    const page = pdfDoc.addPage();
    const { width, height } = page.getSize();
    const fontSize = 12;

    const formattedStartDate = format(startDateTime, "dd/MM/yyyy");
    const formattedEndDate = format(endDateTime, "dd/MM/yyyy");

    page.drawText(`Relatório do Usuário: ${userId}`, {
        x: 50,
        y: height - 50,
        size: 24,
        font: timesBoldFont,
    });

    page.drawText(`Período: ${formattedStartDate} a ${formattedEndDate}`, {
        x: 50,
        y: height - 80,
        size: 14,
        font: timesRomanFont,
    });

    page.drawText("Alertas:", {
        x: 50,
        y: height - 120,
        size: 18,
        font: timesBoldFont,
    });

    if (alerts.length === 0) {
        page.drawText("Nenhum alerta encontrado no período.", {
            x: 70,
            y: height - 150,
            size: fontSize,
            font: timesRomanFont,
        });
    } else {
        alerts.forEach((alert, index) => {
            const formattedDate = format(alert.timestamp, "dd/MM/yyyy HH:mm");
            page.drawText(`${index + 1}. ${alert.type}: ${alert.message} (${formattedDate})`, {
                x: 70,
                y: height - 150 - index * 20,
                size: fontSize,
                font: timesRomanFont,
            });
        });
    }

    const depositsY = height - 170 - Math.max(alerts.length, 1) * 20;
    page.drawText("Depósitos:", {
        x: 50,
        y: depositsY,
        size: 18,
        font: timesBoldFont,
    });

    if (deposits.length === 0) {
        page.drawText("Nenhum depósito encontrado no período.", {
            x: 70,
            y: depositsY - 30,
            size: fontSize,
            font: timesRomanFont,
        });
    } else {
        deposits.forEach((deposit, index) => {
            const formattedDate = format(deposit.timestamp, "dd/MM/yyyy HH:mm");
            page.drawText(`${index + 1}. Valor: R$ ${deposit.value.toFixed(2)} (${formattedDate})`, {
                x: 70,
                y: depositsY - 30 - index * 20,
                size: fontSize,
                font: timesRomanFont,
            });
        });
    }

    const betsY = depositsY - 50 - Math.max(deposits.length, 1) * 20;
    page.drawText("Apostas:", {
        x: 50,
        y: betsY,
        size: 18,
        font: timesBoldFont,
    });

    if (bets.length === 0) {
        page.drawText("Nenhuma aposta encontrada no período.", {
            x: 70,
            y: betsY - 30,
            size: fontSize,
            font: timesRomanFont,
        });
    } else {
        bets.forEach((bet, index) => {
            const formattedDate = format(bet.timestamp, "dd/MM/yyyy HH:mm");
            page.drawText(`${index + 1}. Valor: R$ ${bet.value.toFixed(2)} (${formattedDate})`, {
                x: 70,
                y: betsY - 30 - index * 20,
                size: fontSize,
                font: timesRomanFont,
            });
        });
    }

    const summaryY = betsY - 50 - Math.max(bets.length, 1) * 20;
    page.drawText("Resumo:", {
        x: 50,
        y: summaryY,
        size: 18,
        font: timesBoldFont,
    });

    const totalDeposits = deposits.reduce((sum, deposit) => sum + deposit.value, 0);
    const totalBets = bets.reduce((sum, bet) => sum + bet.value, 0);

    page.drawText(`Total de Depósitos: R$ ${totalDeposits.toFixed(2)}`, {
        x: 70,
        y: summaryY - 30,
        size: fontSize,
        font: timesRomanFont,
    });

    page.drawText(`Total de Apostas: R$ ${totalBets.toFixed(2)}`, {
        x: 70,
        y: summaryY - 50,
        size: fontSize,
        font: timesRomanFont,
    });

    page.drawText(`Saldo: R$ ${(totalDeposits - totalBets).toFixed(2)}`, {
        x: 70,
        y: summaryY - 70,
        size: fontSize,
        font: timesRomanFont,
    });

    const reportsDir = path.join(process.cwd(), "reports");
    if (!fs.existsSync(reportsDir)) {
        fs.mkdirSync(reportsDir, { recursive: true });
    }

    const pdfBytes = await pdfDoc.save();
    const filename = path.join(reportsDir, `report_${userId}_${Date.now()}.pdf`);
    fs.writeFileSync(filename, pdfBytes);

    return filename;
}

module.exports = {
    generateCSVReport,
    generatePDFReport,
};
