const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Jogo Seguro AI API",
      version: "1.0.0",
      description: "API para monitoramento e gestão de segurança no jogo",
    },
  },
  apis: ["./src/routes/*.js"],  // Use esse caminho  
};

const swaggerSpec = swaggerJsDoc(options);

function swaggerDocs(app) {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("📑 Documentação disponível em: http://localhost:1330/api/docs");
}

module.exports = swaggerDocs;
