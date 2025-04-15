const generateLudopatiaReport = (req, res) => {
    const { riskLevel } = req.body;  // Supondo que o nível de risco venha do body

    let message = `O risco identificado é: ${riskLevel}.`;

    if (riskLevel.toLowerCase() === "muito alto") {
        message += " Para uma consulta gratuita com um profissional de saúde, envie um e-mail para contato@jogoseguroia.com.br.";
    }

    res.status(200).json({ message });
};
module.exports = {
    generateLudopatiaReport
}
