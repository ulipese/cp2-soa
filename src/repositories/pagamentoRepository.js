// ============================================================
// repositories/pagamentoRepository.js
// Data-access layer for the Pagamento entity
// ============================================================

const db = require("../database/inMemoryDatabase");

function create({ pedido_id, valor, status, forma_pagamento }) {
  const novoPagamento = {
    id: db.nextId("pagamentos"),
    pedido_id: Number(pedido_id),
    valor,
    status,
    forma_pagamento: forma_pagamento || null,
    data_pagamento: status === "APROVADO" ? new Date().toISOString() : null,
  };
  db.pagamentos.push(novoPagamento);
  return novoPagamento;
}

function findByPedidoId(pedido_id) {
  return db.pagamentos.filter((p) => p.pedido_id === Number(pedido_id));
}

module.exports = { create, findByPedidoId };
