class NotificacaoRepository {
  constructor(container) {
    this.db = container.resolve("db");
  }

  create({ pedido_id, tipo, mensagem }) {
    const novaNotificacao = {
      id: this.db.nextId("notificacoes"),
      pedido_id: Number(pedido_id),
      tipo,
      mensagem,
      data_envio: new Date().toISOString(),
    };
    this.db.notificacoes.push(novaNotificacao);
    return novaNotificacao;
  }

  findAll() {
    return [...this.db.notificacoes];
  }

  findByPedidoId(pedido_id) {
    return this.db.notificacoes.filter((n) => n.pedido_id === Number(pedido_id));
  }
}

module.exports = NotificacaoRepository;
