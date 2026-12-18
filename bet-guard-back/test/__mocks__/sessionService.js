// __mocks__/sessionService.js
module.exports = {
    startSession: jest.fn().mockResolvedValue(true), // Simulando que a sessão sempre começa com sucesso
    getTotalSessionTime: jest.fn().mockResolvedValue(120), // Simulando que o tempo de sessão é sempre 120 minutos
  };
  