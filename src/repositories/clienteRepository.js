// ============================================================
// repositories/clienteRepository.js
// Data-access layer for the Cliente entity
// ============================================================

const db = require("../database/inMemoryDatabase");

function findById(id) {
  return db.clientes.find((c) => c.id === Number(id)) || null;
}

function findAll() {
  return [...db.clientes];
}

function create({ nome, email }) {
  const novoCliente = {
    id: db.clientes.length + 1,
    nome,
    email,
  };
  db.clientes.push(novoCliente);
  return novoCliente;
}

module.exports = { findById, findAll, create };
