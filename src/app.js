// ============================================================
// app.js
// Express application configuration
// ============================================================

const express = require("express");
const errorHandler = require("./middlewares/errorHandler");

const pedidoRoutes = require("./routes/pedidoRoutes");
const produtoRoutes = require("./routes/produtoRoutes");
const clienteRoutes = require("./routes/clienteRoutes");
const notificacaoRoutes = require("./routes/notificacaoRoutes");

const app = express();

app.use(express.json());

// ── Health check ─────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ status: "ok", mensagem: "Sistema de Pedidos - CP2 FIAP" });
});

// ── Domain routes ─────────────────────────────────────────────
app.use("/pedidos", pedidoRoutes);
app.use("/produtos", produtoRoutes);
app.use("/clientes", clienteRoutes);
app.use("/notificacoes", notificacaoRoutes);

// ── Centralised error handler (must be last) ──────────────────
app.use(errorHandler);

module.exports = app;
