class PagamentoRepository {
  constructor(container) {
    this.db = container.resolve("db");
  }

  create({ pedido_id, valor, status, forma_pagamento }) {
    const novoPagamento = {
      id: this.db.nextId("pagamentos"),
      pedido_id: Number(pedido_id),
      valor,
      status,
      forma_pagamento: forma_pagamento || null,
      data_pagamento: status === "APROVADO" ? new Date().toISOString() : null,
    };
    this.db.pagamentos.push(novoPagamento);
    return novoPagamento;
  }

  findByPedidoId(pedido_id) {
    return this.db.pagamentos.filter((p) => p.pedido_id === Number(pedido_id));
  }
}

module.exports = PagamentoRepository;
