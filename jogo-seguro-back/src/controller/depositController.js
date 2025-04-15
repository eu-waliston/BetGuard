const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Função para criar um depósito
async function createDeposit(userId, value) {
    try {
        const deposit = await prisma.deposito.create({
            data: {
                userId,
                value,
                timestamp: new Date(),
            },
        });

        return deposit;
    } catch (error) {
        console.error("Erro ao criar depósito:", error);
        throw error;
    }
}

// Função para obter todos os depósitos
async function getAllDeposits() {
    try {
        return await prisma.deposito.findMany({
            orderBy: {
                timestamp: "desc",
            },
        });
    } catch (error) {
        console.error("Erro ao obter depósitos:", error);
        throw error;
    }
}

module.exports = {
    createDeposit,
    getAllDeposits,
};
