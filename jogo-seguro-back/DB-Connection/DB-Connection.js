require('dotenv').config();
const mysql = require('mysql2/promise');

let pool;

async function connectDB() {
  try {
    pool = await mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT,
    });

    await pool.query('SELECT 1');
    console.log("✅ Conectado ao banco de dados!");
    return pool;
  } catch (error) {
    console.error("❌ Erro ao conectar ao banco de dados:", error.message);
    process.exit(1);
  }
}

module.exports = connectDB;