class ClienteRepository {
  constructor(container) {
    this.db = container.resolve("db");
  }

  findById(id) {
    return this.db.clientes.find((c) => c.id === Number(id)) || null;
  }

  findAll() {
    return [...this.db.clientes];
  }

  create({ nome, email }) {
    const novoCliente = {
      id: this.db.clientes.length + 1,
      nome,
      email,
    };
    this.db.clientes.push(novoCliente);
    return novoCliente;
  }
}

module.exports = ClienteRepository;
