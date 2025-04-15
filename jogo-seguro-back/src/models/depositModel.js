const mongoose = require('mongoose');

const depositSchema = new mongoose.Schema({
    value: {
        type: Number,
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});

const Deposit = mongoose.model('Deposit', depositSchema);

module.exports = Deposit;
