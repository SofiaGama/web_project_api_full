require("dotenv").config();
const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;

const authRoutes = require("./routes/auth");
const auth = require("./middlewares/auth");
const usersRoutes = require("./routes/users");
const cardsRoutes = require("./routes/cards");
const { errors } = require("celebrate");
const errorHandler = require("./middlewares/errorHandler");
const { requestLogger, errorLogger } = require("./middlewares/logger");

mongoose
  .connect("mongodb://localhost:27017/mydb", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Conectado ao MongoDB com sucesso!");
  })
  .catch((err) => {
    console.error("Erro ao conectar ao MongoDB:", err);
  });

app.use(cors());
app.options("*", cors());

app.use(requestLogger);
app.use(express.json());

console.log("--- Tentando carregar rotas de autenticação ---");

app.use("/", authRoutes);

app.use(auth);

app.use("/users", usersRoutes);
app.use("/cards", cardsRoutes);

app.use(errorLogger);

app.use((req, res, next) => {
  console.log(`REQUISICAO RECEBIDA: ${req.method} ${req.url}`);
  const error = new Error("A solicitação não foi encontrada");
  error.statusCode = 404;
  next(error);
});

app.use(errors());
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
