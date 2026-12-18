module.exports = {
    testEnvironment: 'node', // Define que estamos testando um ambiente Node.js
    setupFiles: ['dotenv/config', '<rootDir>/test/setupEnv.js'], // Carrega variáveis de ambiente, se necessário
    verbose: true, // Para imprimir resultados detalhados no console
  };
  