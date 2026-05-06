// ============================================================
// repositories/notificacaoRepository.js
// Data-access layer for the Notificacao entity
// ============================================================

const db = require("../database/inMemoryDatabase");

function create({ pedido_id, tipo, mensagem }) {
  const novaNotificacao = {
    id: db.nextId("notificacoes"),
    pedido_id: Number(pedido_id),
    tipo,
    mensagem,
    data_envio: new Date().toISOString(),
  };
  db.notificacoes.push(novaNotificacao);
  return novaNotificacao;
}

function findAll() {
  return [...db.notificacoes];
}

function findByPedidoId(pedido_id) {
  return db.notificacoes.filter((n) => n.pedido_id === Number(pedido_id));
}

module.exports = { create, findAll, findByPedidoId };
