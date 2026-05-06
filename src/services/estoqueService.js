// ============================================================
// services/estoqueService.js
// Business rules related to inventory management
// ============================================================

const produtoRepository = require("../repositories/produtoRepository");
const {
  ProdutoNaoEncontradoError,
  EstoqueInsuficienteError,
} = require("../exceptions/AppError");

/**
 * Validates that every requested item has a matching product
 * and that there is sufficient stock.
 * @param {Array<{produto_id, quantidade}>} itens
 */
function verificarDisponibilidade(itens) {
  for (const item of itens) {
    const produto = produtoRepository.findById(item.produto_id);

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

/**
 * Reduces stock for each item in the list.
 * Should only be called after verificarDisponibilidade succeeds.
 * @param {Array<{produto_id, quantidade}>} itens
 */
function reduzirEstoque(itens) {
  for (const item of itens) {
    produtoRepository.decrementarEstoque(item.produto_id, item.quantidade);
  }
}

/**
 * Restores stock (used when a payment fails and the order is cancelled).
 * @param {Array<{produto_id, quantidade}>} itens
 */
function restaurarEstoque(itens) {
  for (const item of itens) {
    produtoRepository.incrementarEstoque(item.produto_id, item.quantidade);
  }
}

module.exports = { verificarDisponibilidade, reduzirEstoque, restaurarEstoque };
