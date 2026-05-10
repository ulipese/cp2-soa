
class ProdutoController {
  constructor(container) {
    this.produtoService = container.resolve("ProdutoService");
  }

  listar = (req, res, next) => {
    try {
      return res.status(200).json(this.produtoService.listarProdutos());
    } catch (err) {
      return next(err);
    }
  };

  buscarPorId = (req, res, next) => {
    try {
      const produto = this.produtoService.buscarProdutoPorId(req.params.id);
      return res.status(200).json(produto);
    } catch (err) {
      return next(err);
    }
  };

  criar = (req, res, next) => {
    try {
      const { nome, descricao, preco, quantidade_estoque } = req.body;
      const produto = this.produtoService.criarProduto({ nome, descricao, preco, quantidade_estoque });
      return res.status(201).json(produto);
    } catch (err) {
      return next(err);
    }
  };
}

module.exports = ProdutoController;
