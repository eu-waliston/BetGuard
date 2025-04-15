// limiter.test.js
const rateLimit = require('express-rate-limit');
const limiter = require('../src/middlewares/limiterMiddleware'); // Middleware de limitação de taxa
// const request = require(' ');
const express = require('express');

const app = express();
app.use(limiter);  // Usando o middleware

describe('Limitação de taxa', () => {

  test('Deve retornar erro 429 quando o limite de requisições for excedido', async () => {
    const response = await request(app).get('/api/risk-assessment'); // Assumindo que a rota exista

    expect(response.status).toBe(429); // Status de "Too Many Requests"
    expect(response.body.message).toBe("Muitas requisições. Tente novamente mais tarde.");
  });

});
