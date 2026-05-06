// ============================================================
// services/clienteService.js
// Business rules for customer management
// ============================================================

const clienteRepository = require("../repositories/clienteRepository");
const { ClienteNaoEncontradoError } = require("../exceptions/AppError");

function listarClientes() {
  return clienteRepository.findAll();
}

function buscarClientePorId(id) {
  const cliente = clienteRepository.findById(id);
  if (!cliente) throw new ClienteNaoEncontradoError(id);
  return cliente;
}

function criarCliente({ nome, email }) {
  return clienteRepository.create({ nome, email });
}

module.exports = { listarClientes, buscarClientePorId, criarCliente };
