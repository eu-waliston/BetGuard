// src/services/questionnaireService.js

const ludopatiaQuestions = [
    { id: "q1", text: "Você aposta mais do que deveria?" },
    { id: "q2", text: "Você tenta recuperar perdas apostando mais?" },
    { id: "q3", text: "Você sente necessidade de apostar valores cada vez maiores?" },
    { id: "q4", text: "Você já mentiu sobre quanto apostou?" },
    { id: "q5", text: "Apostar já causou problemas no seu trabalho ou vida pessoal?" }
  ];
  
  function getLudopatiaQuestions() {
    return ludopatiaQuestions;
  }
  
  module.exports = { getLudopatiaQuestions };
  