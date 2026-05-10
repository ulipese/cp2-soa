const express = require("express");
const errorHandler = require("./middlewares/errorHandler");
const bootstrapContainer = require("./container/bootstrap");

// ── Route factories ──
const createPedidoRoutes = require("./routes/pedidoRoutes");
const createProdutoRoutes = require("./routes/produtoRoutes");
const createClienteRoutes = require("./routes/clienteRoutes");
const createNotificacaoRoutes = require("./routes/notificacaoRoutes");

const app = express();

app.use(express.json());

const container = bootstrapContainer();

// ── Health check ──
app.get("/", (req, res) => {
  res.json({ status: "ok", mensagem: "Sistema de Pedidos - CP2 FIAP" });
});

app.use("/pedidos", createPedidoRoutes(container));
app.use("/produtos", createProdutoRoutes(container));
app.use("/clientes", createClienteRoutes(container));
app.use("/notificacoes", createNotificacaoRoutes(container));

app.use(errorHandler);

module.exports = app;
