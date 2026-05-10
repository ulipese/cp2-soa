const TIPOS = {
  PAGAMENTO_APROVADO: "PAGAMENTO_APROVADO",
  PEDIDO_FINALIZADO: "PEDIDO_FINALIZADO",
  PEDIDO_CANCELADO: "PEDIDO_CANCELADO",
  PEDIDO_CRIADO: "PEDIDO_CRIADO",
};

class NotificacaoService {
  constructor(container) {
    this.notificacaoRepository = container.resolve("NotificacaoRepository");
  }

  registrar(pedido_id, tipo, mensagem) {
    const notificacao = this.notificacaoRepository.create({ pedido_id, tipo, mensagem });
    console.log(`[NOTIFICAÇÃO] [${tipo}] Pedido #${pedido_id}: ${mensagem}`);
    return notificacao;
  }

  notificarPagamentoAprovado(pedido_id) {
    return this.registrar(
      pedido_id,
      TIPOS.PAGAMENTO_APROVADO,
      `Pagamento aprovado para o pedido #${pedido_id}.`
    );
  }

  notificarPedidoFinalizado(pedido_id) {
    return this.registrar(
      pedido_id,
      TIPOS.PEDIDO_FINALIZADO,
      `Pedido #${pedido_id} finalizado com sucesso.`
    );
  }

  notificarPedidoCancelado(pedido_id, motivo) {
    return this.registrar(
      pedido_id,
      TIPOS.PEDIDO_CANCELADO,
      `Pedido #${pedido_id} cancelado. Motivo: ${motivo}`
    );
  }

  notificarPedidoCriado(pedido_id) {
    return this.registrar(
      pedido_id,
      TIPOS.PEDIDO_CRIADO,
      `Pedido #${pedido_id} criado e aguardando pagamento.`
    );
  }

  listarNotificacoes() {
    return this.notificacaoRepository.findAll();
  }

  listarNotificacoesDoPedido(pedido_id) {
    return this.notificacaoRepository.findByPedidoId(pedido_id);
  }
}

module.exports = NotificacaoService;
