const prisma = require("./prismaService");

const ludopatiaQuestions = [
    {
        id: "q1",
        text: "Você já sentiu necessidade de apostar quantias de dinheiro cada vez maiores?",
        options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
    },
    {
        id: "q2",
        text: "Você já mentiu para familiares ou amigos sobre quanto dinheiro gasta em jogos?",
        options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
    },
    {
        id: "q3",
        text: "Você já sentiu inquietação ou irritabilidade quando tenta reduzir ou parar de jogar?",
        options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
    },
    {
        id: "q4",
        text: "Você já tentou recuperar dinheiro perdido voltando a jogar no dia seguinte?",
        options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
    },
    {
        id: "q5",
        text: "Você já jogou para escapar de problemas ou aliviar sentimentos de desamparo, culpa, ansiedade ou depressão?",
        options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
    },
    {
        id: "q6",
        text: "Você já colocou em risco ou perdeu relacionamentos importantes, oportunidades de trabalho ou educacionais por causa do jogo?",
        options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
    },
    {
        id: "q7",
        text: "Você já recorreu a empréstimos ou vendeu algo para conseguir dinheiro para jogar?",
        options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
    },
    {
        id: "q8",
        text: "Você já passou muito tempo pensando em jogos, planejando apostas ou estudando formas de conseguir dinheiro para jogar?",
        options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
    },
    {
        id: "q9",
        text: "Você já apostou quando se sentia angustiado, ansioso ou deprimido?",
        options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
    },
];

async function shouldShowQuestionnaire(userId, currentDate) {
    try {

        const lastQuestionnaire = await prisma.questionario.findFirst({
            where: {
                userId,
                responses: {
                    contains: '"type":"ludopatia"',
                },
            },
            orderBy: {
                timestamp: "desc",
            },
        });


        if (!lastQuestionnaire) {
            return true;
        }


        const lastResponseDate = new Date(lastQuestionnaire.timestamp);
        const diffTime = Math.abs(currentDate.getTime() - lastResponseDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));


        return diffDays >= 30;
    } catch (error) {
        console.error("Erro ao verificar questionário periódico:", error);

        return false;
    }
}

function evaluateResponses(responses) {

    const optionValues = {
        Nunca: 0,
        Raramente: 1,
        "Às vezes": 2,
        Frequentemente: 3,
        Sempre: 4,
    };

    let totalScore = 0;
    let answeredQuestions = 0;

    for (const questionId in responses) {
        const response = responses[questionId];
        if (response in optionValues) {
            totalScore += optionValues[response];
            answeredQuestions++;
        }
    }

    const averageScore = answeredQuestions > 0 ? totalScore / answeredQuestions : 0;

    if (averageScore < 1) {
        return {
            riskLevel: "baixo",
            message:
                "Seu comportamento de jogo parece estar dentro de limites saudáveis. Continue jogando de forma responsável.",
        };
    } else if (averageScore < 2.5) {
        return {
            riskLevel: "moderado",
            message:
                "Você apresenta alguns sinais de comportamento de risco. Considere estabelecer limites mais rígidos para seu tempo e dinheiro gastos em jogos.",
        };
    } else {
        return {
            riskLevel: "alto",
            message:
                "Você apresenta vários sinais de comportamento problemático com jogos. Recomendamos fortemente que busque ajuda profissional. Ligue para o CVV: 188 (ligação gratuita) ou acesse https://www.cvv.org.br/",
        };
    }
}

module.exports = {
    shouldShowQuestionnaire,
    ludopatiaQuestions,
    evaluateResponses,
};
