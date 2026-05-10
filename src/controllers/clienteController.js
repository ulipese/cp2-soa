class ClienteController {
  constructor(container) {
    this.clienteService = container.resolve("ClienteService");
  }

  listar = (req, res, next) => {
    try {
      return res.status(200).json(this.clienteService.listarClientes());
    } catch (err) {
      return next(err);
    }
  };

  buscarPorId = (req, res, next) => {
    try {
      const cliente = this.clienteService.buscarClientePorId(req.params.id);
      return res.status(200).json(cliente);
    } catch (err) {
      return next(err);
    }
  };

  criar = (req, res, next) => {
    try {
      const { nome, email } = req.body;
      const cliente = this.clienteService.criarCliente({ nome, email });
      return res.status(201).json(cliente);
    } catch (err) {
      return next(err);
    }
  };
}

module.exports = ClienteController;
