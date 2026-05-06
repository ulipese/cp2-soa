// ============================================================
// repositories/pedidoRepository.js
// Data-access layer for the Pedido entity and its items
// ============================================================

const db = require("../database/inMemoryDatabase");

function findById(id) {
  const pedido = db.pedidos.find((p) => p.id === Number(id)) || null;
  if (!pedido) return null;

  const itens = db.pedido_itens.filter((i) => i.pedido_id === pedido.id);
  return { ...pedido, itens };
}

function findAll() {
  return db.pedidos.map((pedido) => {
    const itens = db.pedido_itens.filter((i) => i.pedido_id === pedido.id);
    return { ...pedido, itens };
  });
}

function create({ cliente_id, valor_total, status }) {
  const novoPedido = {
    id: db.nextId("pedidos"),
    cliente_id: Number(cliente_id),
    valor_total,
    status,
    data_criacao: new Date().toISOString(),
  };
  db.pedidos.push(novoPedido);
  return novoPedido;
}

function addItem({ pedido_id, produto_id, quantidade, preco_unitario, subtotal }) {
  const item = {
    id: db.nextId("pedido_itens"),
    pedido_id: Number(pedido_id),
    produto_id: Number(produto_id),
    quantidade,
    preco_unitario,
    subtotal,
  };
  db.pedido_itens.push(item);
  return item;
}

function updateStatus(id, novoStatus) {
  const pedido = db.pedidos.find((p) => p.id === Number(id));
  if (pedido) {
    pedido.status = novoStatus;
  }
  return pedido;
}

module.exports = { findById, findAll, create, addItem, updateStatus };
