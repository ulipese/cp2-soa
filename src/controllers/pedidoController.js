class PedidoController {
  constructor(container) {
    this.pedidoService = container.resolve("PedidoService");
    this.notificacaoService = container.resolve("NotificacaoService");
  }

  criar = (req, res, next) => {
    try {
      const { cliente_id, itens, forma_pagamento } = req.body;
      const pedido = this.pedidoService.criarPedido({ cliente_id, itens, forma_pagamento });
      return res.status(201).json(pedido);
    } catch (err) {
      return next(err);
    }
  };

  listar = (req, res, next) => {
    try {
      const pedidos = this.pedidoService.listarPedidos();
      return res.status(200).json(pedidos);
    } catch (err) {
      return next(err);
    }
  };

  buscarPorId = (req, res, next) => {
    try {
      const { id } = req.params;
      const pedido = this.pedidoService.buscarPedidoPorId(id);
      return res.status(200).json(pedido);
    } catch (err) {
      return next(err);
    }
  };

  atualizarStatus = (req, res, next) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const pedido = this.pedidoService.atualizarStatus(id, status);
      return res.status(200).json(pedido);
    } catch (err) {
      return next(err);
    }
  };

  listarNotificacoesDoPedido = (req, res, next) => {
    try {
      const { id } = req.params;
      // Ensure pedido exists first
      this.pedidoService.buscarPedidoPorId(id);
      const notificacoes = this.notificacaoService.listarNotificacoesDoPedido(id);
      return res.status(200).json(notificacoes);
    } catch (err) {
      return next(err);
    }
  };
}

module.exports = PedidoController;
