// sessionRoutes.test.js
const request = require('supertest');
const app = require('../src/API'); // A aplicação Express completa
const sessionService = require('../src/services/sessionService');

// Mockando o serviço de sessão
jest.mock('../src/services/sessionService');

describe('Rota de Sessão', () => {

  test('Deve iniciar uma sessão com sucesso', async () => {
    const response = await request(app)
      .post('/api/session/start')
      .send({ userId: 1 });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Session started');
    expect(sessionService.startSession).toHaveBeenCalledWith(1); // Verificando se o método foi chamado corretamente
  });

  test('Deve retornar o tempo total de sessão para um usuário', async () => {
    const response = await request(app)
      .get('/api/session/1/time');

    expect(response.status).toBe(200);
    expect(response.body.userId).toBe(1);
    expect(response.body.sessionTime).toBe(120); // Esperamos o tempo simulado de 120 minutos
  });

  test('Deve retornar erro 500 para sessão não encontrada', async () => {
    // Simulando um erro no serviço de sessão
    sessionService.getTotalSessionTime.mockRejectedValue(new Error('Erro ao recuperar o tempo da sessão'));

    const response = await request(app)
      .get('/api/session/999/time');

    expect(response.status).toBe(500);
    expect(response.body.message).toBe('Erro ao recuperar o tempo da sessão');
  });
});
