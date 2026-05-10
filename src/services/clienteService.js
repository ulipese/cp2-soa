const { ClienteNaoEncontradoError } = require("../exceptions/AppError");

class ClienteService {
  constructor(container) {
    this.clienteRepository = container.resolve("ClienteRepository");
  }

  listarClientes() {
    return this.clienteRepository.findAll();
  }

  buscarClientePorId(id) {
    const cliente = this.clienteRepository.findById(id);
    if (!cliente) throw new ClienteNaoEncontradoError(id);
    return cliente;
  }

  criarCliente({ nome, email }) {
    return this.clienteRepository.create({ nome, email });
  }
}

module.exports = ClienteService;
