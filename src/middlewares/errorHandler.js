// ============================================================
// middlewares/errorHandler.js
// Centralised error-handling middleware
// ============================================================

const { AppError } = require("../exceptions/AppError");

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      erro: err.name,
      mensagem: err.message,
    });
  }

  // Unexpected / unhandled errors
  console.error("[ERRO INTERNO]", err);
  return res.status(500).json({
    erro: "ErroInterno",
    mensagem: "Ocorreu um erro interno no servidor.",
  });
}

module.exports = errorHandler;
