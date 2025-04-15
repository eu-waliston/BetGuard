const express = require('express');
const router = express.Router();
const riskAssessmentController = require('../controller/riskAssessmentController');
const { body, validationResult } = require('express-validator');
const { authenticateToken } = require("../middlewares/authMiddleware");
const apiKeyAuth = require("../auth/apiKeyAuth");

/**
 * @swagger
 * tags:
 *   name: RiskAssessment
 *   description: Rotas para avaliação de risco de apostas
 */

/**
 * @swagger
 * /api/bet:
 *   post:
 *     summary: Realiza a avaliação de risco com base nas apostas, depósitos e alertas
 *     tags: [RiskAssessment]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               bets:
 *                 type: array
 *                 description: Lista de apostas
 *                 items:
 *                   type: object
 *                   properties:
 *                     betId:
 *                       type: string
 *                       example: "12345"
 *                     amount:
 *                       type: number
 *                       example: 100.50
 *               deposits:
 *                 type: array
 *                 description: Lista de depósitos
 *                 items:
 *                   type: object
 *                   properties:
 *                     depositId:
 *                       type: string
 *                       example: "54321"
 *                     value:
 *                       type: number
 *                       example: 200.00
 *               alerts:
 *                 type: array
 *                 description: Lista de alertas
 *                 items:
 *                   type: string
 *                   example: "Alerta de alto risco"
 *     responses:
 *       200:
 *         description: Avaliação de risco realizada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 riskLevel:
 *                   type: string
 *                   example: "Alto"
 *                 recommendations:
 *                   type: array
 *                   items:
 *                     type: string
 *                     example: "Reduzir o valor das apostas"
 *       400:
 *         description: Erro de validação dos dados
 *       500:
 *         description: Erro interno do servidor
 */
router.post('/api/bet',apiKeyAuth, authenticateToken,
    body('bets').isArray().withMessage('Bets should be an array'),
    body('deposits').isArray().withMessage('Deposits should be an array'),
    body('alerts').isArray().withMessage('Alerts should be an array'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    },
    riskAssessmentController.getRiskAssessment
);


module.exports = router;
