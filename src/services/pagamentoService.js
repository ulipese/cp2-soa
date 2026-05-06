// ============================================================
// services/pagamentoService.js
// Business rules for payment processing (simulated)
// ============================================================

const pagamentoRepository = require("../repositories/pagamentoRepository");
const { PagamentoRecusadoError } = require("../exceptions/AppError");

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
function processarPagamento(pedido_id, valor, forma_pagamento = "CARTAO_CREDITO") {
  // Simulate a ~80% approval rate
  const aprovado = Math.random() > 0.2;

  const status = aprovado ? "APROVADO" : "RECUSADO";

  const pagamento = pagamentoRepository.create({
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

function buscarPagamentosDoPedido(pedido_id) {
  return pagamentoRepository.findByPedidoId(pedido_id);
}

module.exports = { processarPagamento, buscarPagamentosDoPedido };
