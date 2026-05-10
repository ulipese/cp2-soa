const { PagamentoRecusadoError } = require("../exceptions/AppError");

class PagamentoService {
  constructor(container) {
    this.pagamentoRepository = container.resolve("PagamentoRepository");
  }

  /**
   * Simulates payment processing.
   * Randomly approves or rejects to reflect real-world scenarios.
   * The caller can also force a specific forma_pagamento for testing.
   *
   * @param {number} pedido_id
   * @param {number} valor
   * @param {string} [forma_pagamento]
   * @returns {object} pagamento record
   */
  processarPagamento(pedido_id, valor, forma_pagamento = "CARTAO_CREDITO") {
    // Simulate a ~80% approval rate
    const aprovado = Math.random() > 0.2;

    const status = aprovado ? "APROVADO" : "RECUSADO";

    const pagamento = this.pagamentoRepository.create({
      pedido_id,
      valor,
      status,
      forma_pagamento,
    });

    if (!aprovado) {
      throw new PagamentoRecusadoError();
    }

    return pagamento;
  }

  buscarPagamentosDoPedido(pedido_id) {
    return this.pagamentoRepository.findByPedidoId(pedido_id);
  }
}

module.exports = PagamentoService;
