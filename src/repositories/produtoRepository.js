class ProdutoRepository {
  constructor(container) {
    this.db = container.resolve("db");
  }

  findById(id) {
    return this.db.produtos.find((p) => p.id === Number(id)) || null;
  }

  findAll() {
    return [...this.db.produtos];
  }

  create({ nome, descricao, preco, quantidade_estoque }) {
    const novoProduto = {
      id: this.db.produtos.length + 1,
      nome,
      descricao,
      preco,
      quantidade_estoque,
    };
    this.db.produtos.push(novoProduto);
    return novoProduto;
  }

  decrementarEstoque(id, quantidade) {
    const produto = this.db.produtos.find((p) => p.id === Number(id));
    if (produto) {
      produto.quantidade_estoque -= quantidade;
    }
  }

  incrementarEstoque(id, quantidade) {
    const produto = this.db.produtos.find((p) => p.id === Number(id));
    if (produto) {
      produto.quantidade_estoque += quantidade;
    }
  }
}

module.exports = ProdutoRepository;
