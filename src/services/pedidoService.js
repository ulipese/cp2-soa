const {
  PedidoNaoEncontradoError,
  PedidoSemItensError,
  TransicaoStatusInvalidaError,
  PagamentoRecusadoError,
} = require("../exceptions/AppError");

// ── Valid status transitions ───
const TRANSICOES_VALIDAS = {
  CRIADO: ["AGUARDANDO_PAGAMENTO", "CANCELADO"],
  AGUARDANDO_PAGAMENTO: ["PAGO", "CANCELADO"],
  PAGO: ["FINALIZADO", "CANCELADO"],
  FINALIZADO: [],
  CANCELADO: [],
};

class PedidoService {
  constructor(container) {
    this.pedidoRepository = container.resolve("PedidoRepository");
    this.produtoRepository = container.resolve("ProdutoRepository");
    this.clienteService = container.resolve("ClienteService");
    this.estoqueService = container.resolve("EstoqueService");
    this.pagamentoService = container.resolve("PagamentoService");
    this.notificacaoService = container.resolve("NotificacaoService");
  }

  validarTransicao(statusAtual, novoStatus) {
    const permitidos = TRANSICOES_VALIDAS[statusAtual] || [];
    if (!permitidos.includes(novoStatus)) {
      throw new TransicaoStatusInvalidaError(statusAtual, novoStatus);
    }
  }

  /**
   * Full order creation flow:
   * 1. Validate items exist
   * 2. Validate client exists
   * 3. Look up products & prices
   * 4. Check stock availability
   * 5. Persist order + items
   * 6. Reduce stock
   * 7. Process payment (simulated)
   * 8. Update status accordingly
   * 9. Register notifications
   */
  criarPedido({ cliente_id, itens, forma_pagamento }) {
    if (!itens || itens.length === 0) {
      throw new PedidoSemItensError();
    }

    this.clienteService.buscarClientePorId(cliente_id);

    this.estoqueService.verificarDisponibilidade(itens);

    let valorTotal = 0;
    const itensComPreco = itens.map((item) => {
      const produto = this.produtoRepository.findById(item.produto_id);
      const subtotal = produto.preco * item.quantidade;
      valorTotal += subtotal;
      return {
        produto_id: produto.id,
        quantidade: item.quantidade,
        preco_unitario: produto.preco,
        subtotal,
      };
    });

    const pedido = this.pedidoRepository.create({
      cliente_id,
      valor_total: valorTotal,
      status: "CRIADO",
    });

    itensComPreco.forEach((item) =>
      this.pedidoRepository.addItem({ pedido_id: pedido.id, ...item })
    );

    this.pedidoRepository.updateStatus(pedido.id, "AGUARDANDO_PAGAMENTO");
    this.notificacaoService.notificarPedidoCriado(pedido.id);

    this.estoqueService.reduzirEstoque(itens);

    try {
      this.pagamentoService.processarPagamento(pedido.id, valorTotal, forma_pagamento);

      this.pedidoRepository.updateStatus(pedido.id, "PAGO");
      this.notificacaoService.notificarPagamentoAprovado(pedido.id);

      this.pedidoRepository.updateStatus(pedido.id, "FINALIZADO");
      this.notificacaoService.notificarPedidoFinalizado(pedido.id);
    } catch (err) {
      if (err instanceof PagamentoRecusadoError) {
        this.estoqueService.restaurarEstoque(itens);
        this.pedidoRepository.updateStatus(pedido.id, "CANCELADO");
        this.notificacaoService.notificarPedidoCancelado(pedido.id, "Pagamento recusado.");
        throw err;
      }
      throw err;
    }

    return this.pedidoRepository.findById(pedido.id);
  }

  listarPedidos() {
    return this.pedidoRepository.findAll();
  }

  buscarPedidoPorId(id) {
    const pedido = this.pedidoRepository.findById(id);
    if (!pedido) throw new PedidoNaoEncontradoError(id);
    return pedido;
  }

  atualizarStatus(id, novoStatus) {
    const pedido = this.pedidoRepository.findById(id);
    if (!pedido) throw new PedidoNaoEncontradoError(id);

    this.validarTransicao(pedido.status, novoStatus);

    this.pedidoRepository.updateStatus(id, novoStatus);

    if (novoStatus === "CANCELADO") {
      const itens = pedido.itens || [];
      this.estoqueService.restaurarEstoque(itens);
      this.notificacaoService.notificarPedidoCancelado(id, "Cancelado manualmente.");
    }

    if (novoStatus === "FINALIZADO") {
      this.notificacaoService.notificarPedidoFinalizado(id);
    }

    return this.pedidoRepository.findById(id);
  }
}

module.exports = PedidoService;
