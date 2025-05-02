// src/controller/recoverController.js
const nodemailer = require("nodemailer");

async function recoverPassword(req, res) {
  const { email } = req.body;

  if (!email) return res.status(400).json({ error: "Email é obrigatório." });

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.ADMIN_EMAIL,
        pass: process.env.ADMIN_PASS, // Use App Password ou variável segura
      },
    });

    await transporter.sendMail({
      from: '"Jogo Seguro IA" <no-reply@jogoseguro.com>',
      to: process.env.ADMIN_DEST_EMAIL || "admin@jogoseguro.com",
      subject: "Recuperação de Senha - Jogo Seguro IA",
      html: `<p>O usuário com o e-mail <strong>${email}</strong> solicitou a recuperação de senha.</p>`,
    });

    res.status(200).json({ message: "Solicitação enviada ao administrador." });
  } catch (err) {
    console.error("Erro ao enviar e-mail:", err);
    res.status(500).json({ error: "Erro interno ao enviar o e-mail." });
  }
}

module.exports = { recoverPassword };
