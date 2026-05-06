// ============================================================
// controllers/clienteController.js
// HTTP layer — delegates ALL business logic to clienteService
// ============================================================

const clienteService = require("../services/clienteService");

function listar(req, res, next) {
  try {
    return res.status(200).json(clienteService.listarClientes());
  } catch (err) {
    return next(err);
  }
}

function buscarPorId(req, res, next) {
  try {
    const cliente = clienteService.buscarClientePorId(req.params.id);
    return res.status(200).json(cliente);
  } catch (err) {
    return next(err);
  }
}

function criar(req, res, next) {
  try {
    const { nome, email } = req.body;
    const cliente = clienteService.criarCliente({ nome, email });
    return res.status(201).json(cliente);
  } catch (err) {
    return next(err);
  }
}

module.exports = { listar, buscarPorId, criar };
