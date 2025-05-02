const db = require('../../DB-Connection/DB-Connection');

// Criar usuário
async function createUser(username, password, email) {
    const query = 'INSERT INTO User (username, password,email) VALUES (?,?,?)';
    const [result] = await db.query(query, [username, password, email]);

    return {
        id: result.insertId,
        username,
        email
    }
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
