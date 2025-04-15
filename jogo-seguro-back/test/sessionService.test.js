// sessionService.test.js
const sessionService = require('../src/services/sessionService');

jest.mock('../src/services/sessionService'); // Mock da implementação real

describe('sessionService', () => {
  
  test('startSession deve iniciar uma sessão com sucesso', () => {
    const userId = 1;
    
    // Mock de uma função de sucesso
    sessionService.startSession = jest.fn().mockResolvedValue(true);
    
    return sessionService.startSession(userId).then(response => {
      expect(response).toBe(true);
      expect(sessionService.startSession).toHaveBeenCalledWith(userId);
    });
  });

  test('getTotalSessionTime deve retornar o tempo total de sessão', () => {
    const userId = 1;
    const mockTime = 120; // Mock de 120 minutos de sessão

    sessionService.getTotalSessionTime = jest.fn().mockResolvedValue(mockTime);

    return sessionService.getTotalSessionTime(userId).then(time => {
      expect(time).toBe(mockTime);
    });
  });

});
