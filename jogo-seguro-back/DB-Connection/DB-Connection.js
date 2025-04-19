// require('dotenv').config();  // Carregar as variáveis de ambiente
// const { URL } = require('url');
// const mysql = require('mysql2/promise');

// let pool;

// async function connectDB() {
//   try {
//     if (!process.env.DATABASE_URL) {
//       throw new Error("DATABASE_URL não encontrada no arquivo .env");
//     }
//     console.log('🌐 DATABASE_URL:', process.env.DATABASE_URL);

//     const dbUrl = new URL(process.env.DATABASE_URL);

//     pool = await mysql.createPool({
//       host: dbUrl.hostname,
//       user: dbUrl.username,
//       password: dbUrl.password,
//       database: dbUrl.pathname.substring(1),
//       port: dbUrl.port || 3306,
//       waitForConnections: true,
//       connectionLimit: 10,
//       queueLimit: 0
//     });

//     await pool.query('SELECT 1');
//     console.log("✅ Conectado ao banco de dados!");
//     return pool;
//   } catch (error) {
//     console.error("❌ Erro ao conectar ao banco de dados:", error.message);
//     process.exit(1);
//   }
// }

// module.exports = connectDB;


// require('dotenv').config();
// const { URL } = require('url');
// const mysql = require('mysql2/promise');

// let pool;

// if (!process.env.DATABASE_URL) {
//   throw new Error("DATABASE_URL não encontrada no .env");
// }

// const dbUrl = new URL(process.env.DATABASE_URL);

// pool = mysql.createPool({
//   host: dbUrl.hostname,
//   user: dbUrl.username,
//   password: dbUrl.password,
//   database: dbUrl.pathname.substring(1),
//   port: dbUrl.port || 3306,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });

// module.exports = pool;


require('dotenv').config();
const { URL } = require('url');
const mysql = require('mysql2/promise');

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL não encontrada no .env");
}

const dbUrl = new URL(process.env.DATABASE_URL);

const pool = mysql.createPool({
  host: dbUrl.hostname,
  user: dbUrl.username,
  password: dbUrl.password,
  database: dbUrl.pathname.substring(1),
  port: dbUrl.port || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

pool.query('SELECT 1') // só pra testar a conexão logo no início
  .then(() => console.log("✅ Conectado ao banco de dados!"))
  .catch(err => {
    console.error("❌ Erro ao conectar ao banco:", err.message);
    process.exit(1);
  });

module.exports = pool;
