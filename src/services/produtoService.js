// ============================================================
// services/produtoService.js
// Business rules for product management
// ============================================================

const produtoRepository = require("../repositories/produtoRepository");
const { ProdutoNaoEncontradoError } = require("../exceptions/AppError");

function listarProdutos() {
  return produtoRepository.findAll();
}

function buscarProdutoPorId(id) {
  const produto = produtoRepository.findById(id);
  if (!produto) throw new ProdutoNaoEncontradoError(id);
  return produto;
}

function criarProduto({ nome, descricao, preco, quantidade_estoque }) {
  return produtoRepository.create({ nome, descricao, preco, quantidade_estoque });
}

module.exports = { listarProdutos, buscarProdutoPorId, criarProduto };
