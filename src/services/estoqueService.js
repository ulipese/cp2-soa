const {
  ProdutoNaoEncontradoError,
  EstoqueInsuficienteError,
} = require("../exceptions/AppError");

class EstoqueService {
  constructor(container) {
    this.produtoRepository = container.resolve("ProdutoRepository");
  }

  verificarDisponibilidade(itens) {
    for (const item of itens) {
      const produto = this.produtoRepository.findById(item.produto_id);

      if (!produto) {
        throw new ProdutoNaoEncontradoError(item.produto_id);
      }

      if (produto.quantidade_estoque < item.quantidade) {
        throw new EstoqueInsuficienteError(
          produto.nome,
          produto.quantidade_estoque,
          item.quantidade
        );
      }
    }
  }


  reduzirEstoque(itens) {
    for (const item of itens) {
      this.produtoRepository.decrementarEstoque(item.produto_id, item.quantidade);
    }
  }

  restaurarEstoque(itens) {
    for (const item of itens) {
      this.produtoRepository.incrementarEstoque(item.produto_id, item.quantidade);
    }
  }
}

module.exports = EstoqueService;
