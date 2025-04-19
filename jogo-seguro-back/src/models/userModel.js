// const db = require('../../DB-Connection/DB-Connection');


// // Criar usuário
// async function createUser(username, password) {
//     const query = 'INSERT INTO users (username, password) VALUES (?, ?)';
//     await db.query(query, [username, password]);
// }

// // Obter usuário por nome
// async function getUserByUsername(username) {
//     const query = 'SELECT * FROM users WHERE username = ?';
//     const [rows] = await db.query(query, [username]);
//     return rows[0];
// }

// module.exports = {
//     createUser,
//     getUserByUsername
// }


const db = require('../../DB-Connection/DB-Connection');

// Criar usuário
async function createUser(username, password) {
    const query = 'INSERT INTO User (username, password) VALUES (?, ?)';
    await db.query(query, [username, password]);
}

// Obter usuário por nome
async function getUserByUsername(username) {
    const query = 'SELECT * FROM User WHERE username = ?';
    const [rows] = await db.query(query, [username]);
    return rows[0];
}

module.exports = {
    createUser,
    getUserByUsername
}
