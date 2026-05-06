// ============================================================
// controllers/produtoController.js
// HTTP layer — delegates ALL business logic to produtoService
// ============================================================

const produtoService = require("../services/produtoService");

function listar(req, res, next) {
  try {
    return res.status(200).json(produtoService.listarProdutos());
  } catch (err) {
    return next(err);
  }
}

function buscarPorId(req, res, next) {
  try {
    const produto = produtoService.buscarProdutoPorId(req.params.id);
    return res.status(200).json(produto);
  } catch (err) {
    return next(err);
  }
}

function criar(req, res, next) {
  try {
    const { nome, descricao, preco, quantidade_estoque } = req.body;
    const produto = produtoService.criarProduto({ nome, descricao, preco, quantidade_estoque });
    return res.status(201).json(produto);
  } catch (err) {
    return next(err);
  }
}

module.exports = { listar, buscarPorId, criar };
