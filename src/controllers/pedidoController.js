// ============================================================
// controllers/pedidoController.js
// HTTP layer — delegates ALL business logic to pedidoService
// ============================================================

const pedidoService = require("../services/pedidoService");
const notificacaoService = require("../services/notificacaoService");

function criar(req, res, next) {
  try {
    const { cliente_id, itens, forma_pagamento } = req.body;
    const pedido = pedidoService.criarPedido({ cliente_id, itens, forma_pagamento });
    return res.status(201).json(pedido);
  } catch (err) {
    return next(err);
  }
}

function listar(req, res, next) {
  try {
    const pedidos = pedidoService.listarPedidos();
    return res.status(200).json(pedidos);
  } catch (err) {
    return next(err);
  }
}

function buscarPorId(req, res, next) {
  try {
    const { id } = req.params;
    const pedido = pedidoService.buscarPedidoPorId(id);
    return res.status(200).json(pedido);
  } catch (err) {
    return next(err);
  }
}

function atualizarStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const pedido = pedidoService.atualizarStatus(id, status);
    return res.status(200).json(pedido);
  } catch (err) {
    return next(err);
  }
}

function listarNotificacoesDoPedido(req, res, next) {
  try {
    const { id } = req.params;
    // Ensure pedido exists first
    pedidoService.buscarPedidoPorId(id);
    const notificacoes = notificacaoService.listarNotificacoesDoPedido(id);
    return res.status(200).json(notificacoes);
  } catch (err) {
    return next(err);
  }
}

module.exports = { criar, listar, buscarPorId, atualizarStatus, listarNotificacoesDoPedido };
