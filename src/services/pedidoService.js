// ============================================================
// services/pedidoService.js
// Orchestrates the full order flow:
//   CRIADO → AGUARDANDO_PAGAMENTO → PAGO → FINALIZADO
//                                       ↘ CANCELADO
// ============================================================

const pedidoRepository = require("../repositories/pedidoRepository");
const produtoRepository = require("../repositories/produtoRepository");
const clienteService = require("./clienteService");
const estoqueService = require("./estoqueService");
const pagamentoService = require("./pagamentoService");
const notificacaoService = require("./notificacaoService");

const {
  PedidoNaoEncontradoError,
  PedidoSemItensError,
  TransicaoStatusInvalidaError,
  PagamentoRecusadoError,
} = require("../exceptions/AppError");

// ── Valid status transitions ─────────────────────────────────
const TRANSICOES_VALIDAS = {
  CRIADO: ["AGUARDANDO_PAGAMENTO", "CANCELADO"],
  AGUARDANDO_PAGAMENTO: ["PAGO", "CANCELADO"],
  PAGO: ["FINALIZADO", "CANCELADO"],
  FINALIZADO: [],
  CANCELADO: [],
};

function validarTransicao(statusAtual, novoStatus) {
  const permitidos = TRANSICOES_VALIDAS[statusAtual] || [];
  if (!permitidos.includes(novoStatus)) {
    throw new TransicaoStatusInvalidaError(statusAtual, novoStatus);
  }
}

// ── Create order ─────────────────────────────────────────────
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
function criarPedido({ cliente_id, itens, forma_pagamento }) {
  // 1. Must have at least one item
  if (!itens || itens.length === 0) {
    throw new PedidoSemItensError();
  }

  // 2. Client must exist
  clienteService.buscarClientePorId(cliente_id);

  // 3. Check products and stock
  estoqueService.verificarDisponibilidade(itens);

  // 4. Calculate total value
  let valorTotal = 0;
  const itensComPreco = itens.map((item) => {
    const produto = produtoRepository.findById(item.produto_id);
    const subtotal = produto.preco * item.quantidade;
    valorTotal += subtotal;
    return {
      produto_id: produto.id,
      quantidade: item.quantidade,
      preco_unitario: produto.preco,
      subtotal,
    };
  });

  // 5. Persist order with initial status
  const pedido = pedidoRepository.create({
    cliente_id,
    valor_total: valorTotal,
    status: "CRIADO",
  });

  // 6. Persist order items
  itensComPreco.forEach((item) =>
    pedidoRepository.addItem({ pedido_id: pedido.id, ...item })
  );

  // 7. Advance to AGUARDANDO_PAGAMENTO
  pedidoRepository.updateStatus(pedido.id, "AGUARDANDO_PAGAMENTO");
  notificacaoService.notificarPedidoCriado(pedido.id);

  // 8. Reduce stock
  estoqueService.reduzirEstoque(itens);

  // 9. Process payment
  try {
    pagamentoService.processarPagamento(pedido.id, valorTotal, forma_pagamento);

    // Payment approved
    pedidoRepository.updateStatus(pedido.id, "PAGO");
    notificacaoService.notificarPagamentoAprovado(pedido.id);

    // Finalize order
    pedidoRepository.updateStatus(pedido.id, "FINALIZADO");
    notificacaoService.notificarPedidoFinalizado(pedido.id);
  } catch (err) {
    if (err instanceof PagamentoRecusadoError) {
      // Rollback stock and cancel order
      estoqueService.restaurarEstoque(itens);
      pedidoRepository.updateStatus(pedido.id, "CANCELADO");
      notificacaoService.notificarPedidoCancelado(pedido.id, "Pagamento recusado.");
      throw err;
    }
    throw err;
  }

  return pedidoRepository.findById(pedido.id);
}

// ── List orders ───────────────────────────────────────────────
function listarPedidos() {
  return pedidoRepository.findAll();
}

// ── Get single order ──────────────────────────────────────────
function buscarPedidoPorId(id) {
  const pedido = pedidoRepository.findById(id);
  if (!pedido) throw new PedidoNaoEncontradoError(id);
  return pedido;
}

// ── Manual status update ──────────────────────────────────────
function atualizarStatus(id, novoStatus) {
  const pedido = pedidoRepository.findById(id);
  if (!pedido) throw new PedidoNaoEncontradoError(id);

  validarTransicao(pedido.status, novoStatus);

  pedidoRepository.updateStatus(id, novoStatus);

  if (novoStatus === "CANCELADO") {
    const itens = pedido.itens || [];
    estoqueService.restaurarEstoque(itens);
    notificacaoService.notificarPedidoCancelado(id, "Cancelado manualmente.");
  }

  if (novoStatus === "FINALIZADO") {
    notificacaoService.notificarPedidoFinalizado(id);
  }

  return pedidoRepository.findById(id);
}

module.exports = { criarPedido, listarPedidos, buscarPedidoPorId, atualizarStatus };
