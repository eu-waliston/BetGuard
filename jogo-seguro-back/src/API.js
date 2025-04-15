const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const cors = require("cors");
const helmet = require("helmet");
const limiter = require("./middlewares/limiter");
const logger = require('./config/logger');
const connectDB = require("../DB-Connection/DB-Connection");
const apiKeyRoutes = require("./routes/apiKeyRoutes");

const riskAssessmentRoutes = require('./routes/riskAssessmentRoutes');
const authRoutes = require("./routes/authRoutes");
const sessionRoutes = require("./routes/sessionRoutes");
const depositRoutes = require('./routes/depositRoutes');
const reportRoutes = require("./routes/reportRoutes");
const swaggerDocs = require("./config/swagger");
const apiKeyAuth = require("./middlewares/apiKeyMiddleware");

const app = express();

app.use(morgan("combined", { stream: { write: (message) => logger.info(message.trim()) } }));

//Connecting the Database
connectDB();

// Middlewares
app.use(express.json());
app.use(cors({ origin: "*" }));
app.use(helmet());
app.use(limiter);

// ROTAS:
app.use("/", apiKeyRoutes);
app.use("/", apiKeyAuth(["admin", "cliente", "teste"]), authRoutes);
app.use('/', riskAssessmentRoutes);
app.use('/', sessionRoutes);
app.use("/", apiKeyAuth(["admin", "cliente", "teste"]), depositRoutes);
app.use("/", reportRoutes)


// Documentação
swaggerDocs(app);

// Middleware de erro
app.use((err, req, res, next) => {
  logger.error(`Erro: ${err.message}`);
  res.status(500).json({ message: "Erro interno do servidor" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
