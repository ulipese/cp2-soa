class PedidoRepository {
  constructor(container) {
    this.db = container.resolve("db");
  }

  findById(id) {
    const pedido = this.db.pedidos.find((p) => p.id === Number(id)) || null;
    if (!pedido) return null;

    const itens = this.db.pedido_itens.filter((i) => i.pedido_id === pedido.id);
    return { ...pedido, itens };
  }

  findAll() {
    return this.db.pedidos.map((pedido) => {
      const itens = this.db.pedido_itens.filter((i) => i.pedido_id === pedido.id);
      return { ...pedido, itens };
    });
  }

  create({ cliente_id, valor_total, status }) {
    const novoPedido = {
      id: this.db.nextId("pedidos"),
      cliente_id: Number(cliente_id),
      valor_total,
      status,
      data_criacao: new Date().toISOString(),
    };
    this.db.pedidos.push(novoPedido);
    return novoPedido;
  }

  addItem({ pedido_id, produto_id, quantidade, preco_unitario, subtotal }) {
    const item = {
      id: this.db.nextId("pedido_itens"),
      pedido_id: Number(pedido_id),
      produto_id: Number(produto_id),
      quantidade,
      preco_unitario,
      subtotal,
    };
    this.db.pedido_itens.push(item);
    return item;
  }

  updateStatus(id, novoStatus) {
    const pedido = this.db.pedidos.find((p) => p.id === Number(id));
    if (pedido) {
      pedido.status = novoStatus;
    }
    return pedido;
  }
}

module.exports = PedidoRepository;
