const { ProdutoNaoEncontradoError } = require("../exceptions/AppError");

class ProdutoService {
  constructor(container) {
    this.produtoRepository = container.resolve("ProdutoRepository");
  }

  listarProdutos() {
    return this.produtoRepository.findAll();
  }

  buscarProdutoPorId(id) {
    const produto = this.produtoRepository.findById(id);
    if (!produto) throw new ProdutoNaoEncontradoError(id);
    return produto;
  }

  criarProduto({ nome, descricao, preco, quantidade_estoque }) {
    return this.produtoRepository.create({ nome, descricao, preco, quantidade_estoque });
  }
}

module.exports = ProdutoService;
