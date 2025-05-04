const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const cors = require("cors");
const helmet = require("helmet");
const limiter = require("./middlewares/limiterMiddleware");
const logger = require('./config/loggerConfig');
const connectDB = require("../DB-Connection/DB-Connection");

const betsRoutes = require("./routes/betRoutes")
const apiKeyRoutes = require("./routes/apiKeyRoutes");
const riskAssessmentRoutes = require('./routes/riskAssessmentRoutes');
const authRoutes = require("./routes/authRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const depositRoutes = require('./routes/depositRoutes');
const reportRoutes = require("./routes/reportRoutes");
const swaggerDocs = require("./config/swaggerConfig");
const questionnaireRoute = require("./routes/questionnaireRoutes");
const { generalLimiter } = require("./middlewares/rateLimiterMiddleware");
const integratedBetRoutes = require('./routes/integratedBetRoutes');
const recoverRoutes = require("./routes/recoverRoutes");
const alertsRoutes = require('./routes/alertRoutes');
const requestRoutes = require("./routes/requestsRoutes");
const getUsersRoutes = require("./routes/userRoutes")

const app = express();

app.use(morgan("combined", { stream: { write: (message) => logger.info(message.trim()) } }));

//Connecting the Database
// pool();

// Middlewares
app.use(express.json());
app.use(cors({ origin: "*" }));
app.use(helmet());
app.use(limiter);
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.json());
app.use(generalLimiter)

// ROTAS:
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
app.use('/api', alertsRoutes);
app.use('/', requestRoutes);
app.use('/', getUsersRoutes);


// Documentação
swaggerDocs(app);

// Middleware de erro
app.use((err, req, res, next) => {
  logger.error(`Erro: ${err.message}`);
  res.status(500).json({ message: "Erro interno do servidor" });
});

const PORT = process.env.DEV;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
