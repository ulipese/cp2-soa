// ============================================================
// database/inMemoryDatabase.js
// Simulates the relational data store in memory
// Seeded with example data matching the SQL script in the spec
// ============================================================

const { v4: uuidv4 } = require("uuid");

const db = {
  clientes: [
    { id: 1, nome: "Ana Souza", email: "ana@email.com" },
    { id: 2, nome: "Bruno Lima", email: "bruno@email.com" },
    { id: 3, nome: "Carla Mendes", email: "carla@email.com" },
  ],

  produtos: [
    {
      id: 1,
      nome: "Hambúrguer Artesanal",
      descricao: "Pão, carne, queijo e molho especial",
      preco: 32.9,
      quantidade_estoque: 10,
    },
    {
      id: 2,
      nome: "Pizza Calabresa",
      descricao: "Pizza média de calabresa",
      preco: 49.9,
      quantidade_estoque: 5,
    },
    {
      id: 3,
      nome: "Refrigerante 2L",
      descricao: "Refrigerante cola 2 litros",
      preco: 12.0,
      quantidade_estoque: 20,
    },
    {
      id: 4,
      nome: "Batata Frita",
      descricao: "Porção média de batata frita",
      preco: 18.5,
      quantidade_estoque: 8,
    },
  ],

  pedidos: [],
  pedido_itens: [],
  pagamentos: [],
  notificacoes: [],

  // auto-increment counters
  _counters: {
    pedidos: 0,
    pedido_itens: 0,
    pagamentos: 0,
    notificacoes: 0,
  },

  nextId(table) {
    this._counters[table] += 1;
    return this._counters[table];
  },
};

module.exports = db;
