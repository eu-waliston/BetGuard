// authRoutes.test.js
const request = require('supertest');
const app = require('../src/API');

describe('Rota de Autenticação', () => {

  test('Deve registrar um novo usuário', async () => {
    const newUser = {
      username: 'testuser',
      password: 'password123'
    };

    const response = await request(app)
      .post('/api/auth/register')
      .send(newUser);

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Usuário registrado com sucesso');
  });

  test('Deve permitir login de um usuário existente', async () => {
    const credentials = {
      username: 'testuser',
      password: 'password123'
    };

    const response = await request(app)
      .post('/api/auth/login')
      .send(credentials);

    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });

  test('Deve retornar erro 400 em caso de credenciais inválidas', async () => {
    const credentials = {
      username: 'wronguser',
      password: 'wrongpassword'
    };

    const response = await request(app)
      .post('/api/auth/login')
      .send(credentials);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Credenciais inválidas');
  });

});
