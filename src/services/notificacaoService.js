// ============================================================
// services/notificacaoService.js
// Handles event notifications (logged to console + persisted)
// ============================================================

const notificacaoRepository = require("../repositories/notificacaoRepository");

const TIPOS = {
  PAGAMENTO_APROVADO: "PAGAMENTO_APROVADO",
  PEDIDO_FINALIZADO: "PEDIDO_FINALIZADO",
  PEDIDO_CANCELADO: "PEDIDO_CANCELADO",
  PEDIDO_CRIADO: "PEDIDO_CRIADO",
};

function registrar(pedido_id, tipo, mensagem) {
  const notificacao = notificacaoRepository.create({ pedido_id, tipo, mensagem });
  console.log(`[NOTIFICAÇÃO] [${tipo}] Pedido #${pedido_id}: ${mensagem}`);
  return notificacao;
}

function notificarPagamentoAprovado(pedido_id) {
  return registrar(
    pedido_id,
    TIPOS.PAGAMENTO_APROVADO,
    `Pagamento aprovado para o pedido #${pedido_id}.`
  );
}

function notificarPedidoFinalizado(pedido_id) {
  return registrar(
    pedido_id,
    TIPOS.PEDIDO_FINALIZADO,
    `Pedido #${pedido_id} finalizado com sucesso.`
  );
}

function notificarPedidoCancelado(pedido_id, motivo) {
  return registrar(
    pedido_id,
    TIPOS.PEDIDO_CANCELADO,
    `Pedido #${pedido_id} cancelado. Motivo: ${motivo}`
  );
}

function notificarPedidoCriado(pedido_id) {
  return registrar(
    pedido_id,
    TIPOS.PEDIDO_CRIADO,
    `Pedido #${pedido_id} criado e aguardando pagamento.`
  );
}

function listarNotificacoes() {
  return notificacaoRepository.findAll();
}

function listarNotificacoesDoPedido(pedido_id) {
  return notificacaoRepository.findByPedidoId(pedido_id);
}

module.exports = {
  TIPOS,
  notificarPagamentoAprovado,
  notificarPedidoFinalizado,
  notificarPedidoCancelado,
  notificarPedidoCriado,
  listarNotificacoes,
  listarNotificacoesDoPedido,
};
