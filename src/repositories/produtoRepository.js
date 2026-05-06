// ============================================================
// repositories/produtoRepository.js
// Data-access layer for the Produto entity
// ============================================================

const db = require("../database/inMemoryDatabase");

function findById(id) {
  return db.produtos.find((p) => p.id === Number(id)) || null;
}

function findAll() {
  return [...db.produtos];
}

function create({ nome, descricao, preco, quantidade_estoque }) {
  const novoProduto = {
    id: db.produtos.length + 1,
    nome,
    descricao,
    preco,
    quantidade_estoque,
  };
  db.produtos.push(novoProduto);
  return novoProduto;
}

function decrementarEstoque(id, quantidade) {
  const produto = db.produtos.find((p) => p.id === Number(id));
  if (produto) {
    produto.quantidade_estoque -= quantidade;
  }
}

function incrementarEstoque(id, quantidade) {
  const produto = db.produtos.find((p) => p.id === Number(id));
  if (produto) {
    produto.quantidade_estoque += quantidade;
  }
}

module.exports = { findById, findAll, create, decrementarEstoque, incrementarEstoque };
