// ============================================================
// controllers/notificacaoController.js
// ============================================================

const notificacaoService = require("../services/notificacaoService");

function listar(req, res, next) {
  try {
    return res.status(200).json(notificacaoService.listarNotificacoes());
  } catch (err) {
    return next(err);
  }
}

module.exports = { listar };
