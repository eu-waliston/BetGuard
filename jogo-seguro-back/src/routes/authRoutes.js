// const express = require("express");
// const {generateToken, hashPassword, comparePassword} = require("../services/authService");
// const router = express.Router();

// const bcrypt = require('bcrypt');
// const jwt = require("jsonwebtoken")
// const {getUserByUsername} = require('../models/userModel.js');
// const {authenticateToken} = require('../middlewares/authMiddleware.js');
// const {loginLimiter} = require('../middlewares/rateLimiterMiddleware.js');
// const {createUser} = require("../models/userModel");

// const apiKeyAuth = require("../auth/apiKeyAuth");

// /**
//  * @swagger
//  * tags:
//  *   name: Auth
//  *   description: Rotas de autenticação e perfil de usuário
//  */

// /**
//  * @swagger
//  * /api/register:
//  *   post:
//  *     summary: Registra um novo usuário
//  *     tags: [Auth]
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               username:
//  *                 type: string
//  *                 description: Nome de usuário para registro
//  *                 example: usuario123
//  *               password:
//  *                 type: string
//  *                 description: Senha do usuário
//  *                 example: senhaSegura
//  *     responses:
//  *       201:
//  *         description: Usuário registrado com sucesso
//  *       400:
//  *         description: Username e senha são obrigatórios
//  *       500:
//  *         description: Erro ao registrar o usuário
//  */
// router.post('/api/register',  apiKeyAuth, async (req, res) => {
//     const {username, password} = req.body;

//     if (!username || !password) {
//         return res.status(400).json({message: 'Username e senha são obrigatórios'});
//     }

//     try {
//         const hashedPassword = await bcrypt.hash(password, 10);
//         await createUser(username, hashedPassword);
//         res.status(201).json({message: 'Usuário registrado com sucesso'});
//     } catch (err) {
//         res.status(500).json({message: 'Erro ao registrar o usuário', error: err.message});
//     }
// });

// /**
//  * @swagger
//  * /api/login:
//  *   post:
//  *     summary: Realiza o login de um usuário
//  *     tags: [Auth]
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             properties:
//  *               username:
//  *                 type: string
//  *                 description: Nome de usuário para login
//  *                 example: usuario123
//  *               password:
//  *                 type: string
//  *                 description: Senha do usuário
//  *                 example: senhaSegura
//  *     responses:
//  *       200:
//  *         description: Login bem-sucedido
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 message:
//  *                   type: string
//  *                   example: Login bem-sucedido
//  *                 token:
//  *                   type: string
//  *                   description: Token JWT gerado
//  *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
//  *       401:
//  *         description: Senha incorreta
//  *       404:
//  *         description: Usuário não encontrado
//  *       500:
//  *         description: Erro no login
//  */
// router.post('/api/login', loginLimiter, apiKeyAuth, async (req, res) => {
//     const {username, password} = req.body;

//     try {
//         const user = await getUserByUsername(username);
//         if (!user) return res.status(404).json({message: 'Usuário não encontrado'});

//         const isPasswordValid = await bcrypt.compare(password, user.password);
//         if (!isPasswordValid) return res.status(401).json({message: 'Senha incorreta'});

//         const token = jwt.sign({userId: user.id}, process.env.JWT_SECRET, {expiresIn: '1h'});
//         res.json({message: 'Login bem-sucedido', token});
//     } catch (err) {
//         res.status(500).json({message: 'Erro no login', error: err.message});
//     }
// });

// /**
//  * @swagger
//  * /api/profile:
//  *   get:
//  *     summary: Retorna o perfil do usuário autenticado
//  *     tags: [Auth]
//  *     security:
//  *       - bearerAuth: []
//  *     responses:
//  *       200:
//  *         description: Perfil do usuário autenticado
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: object
//  *               properties:
//  *                 message:
//  *                   type: string
//  *                   example: Bem-vindo ao perfil, usuário 1
//  *       401:
//  *         description: Token inválido ou não fornecido
//  */
// router.get('/api/profile', authenticateToken,  apiKeyAuth, async (req, res) => {
//     res.json({message: `Bem-vindo ao perfil, usuário ${req.user.userId}`});
// });

// module.exports = router

const express = require("express");
const { generateToken, hashPassword, comparePassword } = require("../services/authService");
const router = express.Router();

const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const { getUserByUsername } = require('../models/userModel.js');
const { authenticateToken } = require('../middlewares/authMiddleware.js');
const { loginLimiter } = require('../middlewares/rateLimiterMiddleware.js');
const { createUser } = require("../models/userModel");

const apiKeyAuth = require("../auth/apiKeyAuth");

// const createUser = async (username, hashedPassword) => {
//     try {
//       const user = await prisma.user.create({
//         data: {
//           username: username,
//           password: hashedPassword,
//         },
//       });
//       return user;
//     } catch (err) {
//       throw new Error('Erro ao registrar o usuário');
//     }
//   };


/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Rotas de autenticação e perfil de usuário
 */

/**
 * @swagger
 * /api/register:
 *   post:
 *     summary: Registra um novo usuário
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: Nome de usuário para registro
 *                 example: usuario123
 *               password:
 *                 type: string
 *                 description: Senha do usuário
 *                 example: senhaSegura
 *     responses:
 *       201:
 *         description: Usuário registrado com sucesso
 *       400:
 *         description: Username e senha são obrigatórios
 *       500:
 *         description: Erro ao registrar o usuário
 */
router.post('/api/register', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username e senha são obrigatórios' });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10); // Usando um salt de 10
        await createUser(username, hashedPassword);
        res.status(201).json({ message: 'Usuário registrado com sucesso' });
    } catch (err) {
        res.status(500).json({ message: 'Erro ao registrar o usuário', error: err.message });
    }
});

/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Realiza o login de um usuário
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: Nome de usuário para login
 *                 example: usuario123
 *               password:
 *                 type: string
 *                 description: Senha do usuário
 *                 example: senhaSegura
 *     responses:
 *       200:
 *         description: Login bem-sucedido
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Login bem-sucedido
 *                 token:
 *                   type: string
 *                   description: Token JWT gerado
 *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       401:
 *         description: Senha incorreta
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro no login
 */
router.post('/api/login', loginLimiter, async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await getUserByUsername(username);
        if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(401).json({ message: 'Senha incorreta' });

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ message: 'Login bem-sucedido', token });
    } catch (err) {
        res.status(500).json({ message: 'Erro no login', error: err.message });
    }
});

/**
 * @swagger
 * /api/profile:
 *   get:
 *     summary: Retorna o perfil do usuário autenticado
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil do usuário autenticado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Bem-vindo ao perfil, usuário 1
 *       401:
 *         description: Token inválido ou não fornecido
 */
router.get('/api/profile', authenticateToken, async (req, res) => {
    res.json({ message: `Bem-vindo ao perfil, usuário ${req.user.userId}` });
});

module.exports = router;
