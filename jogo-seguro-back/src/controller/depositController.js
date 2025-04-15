const Deposit = require('../models/depositModel');

// Função para criar um depósito
async function createDeposit(value) {
    try {
        const timestamp = new Date();
        const deposit = { value, timestamp };

        // Aqui você pode salvar no banco de dados usando um ORM ou diretamente
        await Deposit.create(deposit);

        return deposit;
    } catch (error) {
        console.error('Erro ao criar depósito:', error);
        throw error;
    }
}

// Função para obter todos os depósitos
async function getAllDeposits() {
    try {
        const deposits = await Deposit.find();
        return deposits;
    } catch (error) {
        console.error('Erro ao obter depósitos:', error);
        throw error;
    }
}

module.exports = {
    createDeposit,
    getAllDeposits
};
