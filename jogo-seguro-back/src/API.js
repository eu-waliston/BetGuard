require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const helmet = require("helmet");
const logger = require("./config/loggerConfig");
const prisma = require("./services/prismaService");
const betsRoutes = require("./routes/betRoutes");
const apiKeyRoutes = require("./routes/apiKeyRoutes");
const riskAssessmentRoutes = require("./routes/riskAssessmentRoutes");
const authRoutes = require("./routes/authRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const depositRoutes = require("./routes/depositRoutes");
const reportRoutes = require("./routes/reportRoutes");
const swaggerDocs = require("./config/swaggerConfig");
const questionnaireRoute = require("./routes/questionnaireRoutes");
const { generalLimiter } = require("./middlewares/rateLimiterMiddleware");
const integratedBetRoutes = require("./routes/integratedBetRoutes");
const recoverRoutes = require("./routes/recoverRoutes");
const alertsRoutes = require("./routes/alertRoutes");
const requestRoutes = require("./routes/requestsRoutes");
const getUsersRoutes = require("./routes/userRoutes");

const app = express();
const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:5173").split(",").map((origin) => origin.trim()).filter(Boolean);
app.use(morgan("combined", { stream: { write: (message) => logger.info(message.trim()) } }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
  const error = new Error("Origem não permitida pelo CORS");
  error.status = 403;
  return callback(error);
} }));
app.use(helmet());
app.use(generalLimiter);
app.get("/health", (_req, res) => res.status(200).json({ status: "ok", service: "jogo-seguro-api" }));
app.get("/ready", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return res.status(200).json({ status: "ready", database: "connected" });
  } catch (error) {
    logger.error(`Verificação de banco falhou: ${error.message}`);
    return res.status(503).json({ status: "not_ready", database: "unavailable" });
  }
});
app.use("/", apiKeyRoutes);
app.use("/", authRoutes);
app.use("/", riskAssessmentRoutes);
app.use("/", sessionRoutes);
app.use("/", depositRoutes);
app.use("/", reportRoutes);
app.use("/", questionnaireRoute);
app.use("/", integratedBetRoutes);
app.use("/", recoverRoutes);
app.use("/", betsRoutes);
app.use("/api", alertsRoutes);
app.use("/", requestRoutes);
app.use("/", getUsersRoutes);
swaggerDocs(app);
app.use((err, req, res, next) => {
  logger.error(`Erro: ${err.message}`);
  if (res.headersSent) return next(err);
  res.status(err.status || 500).json({ message: err.message === "Origem não permitida pelo CORS" ? err.message : "Erro interno do servidor" });
});
const PORT = Number(process.env.PORT || process.env.DEV || 1330);
if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET não configurado. Defina a variável no arquivo .env.");
if (require.main === module) {
  prisma.$connect()
    .then(() => app.listen(PORT, () => logger.info(`API Jogo Seguro disponível na porta ${PORT}`)))
    .catch((error) => {
      logger.error(`Não foi possível conectar ao MySQL: ${error.message}`);
      process.exitCode = 1;
    });
}
module.exports = app;
