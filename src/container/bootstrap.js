const Container = require("./Container");

// Database
const Database = require("../database/inMemoryDatabase");

// Repositories
const PedidoRepository = require("../repositories/PedidoRepository");
const ProdutoRepository = require("../repositories/ProdutoRepository");
const ClienteRepository = require("../repositories/ClienteRepository");
const PagamentoRepository = require("../repositories/PagamentoRepository");
const NotificacaoRepository = require("../repositories/NotificacaoRepository");

// Services
const ClienteService = require("../services/ClienteService");
const EstoqueService = require("../services/EstoqueService");
const NotificacaoService = require("../services/NotificacaoService");
const PagamentoService = require("../services/PagamentoService");
const ProdutoService = require("../services/ProdutoService");
const PedidoService = require("../services/PedidoService");

function bootstrapContainer() {
  const container = new Container();

  container.registerSingleton("db", () => new Database());

  container.registerClass("PedidoRepository", PedidoRepository, true);
  container.registerClass("ProdutoRepository", ProdutoRepository, true);
  container.registerClass("ClienteRepository", ClienteRepository, true);
  container.registerClass("PagamentoRepository", PagamentoRepository, true);
  container.registerClass("NotificacaoRepository", NotificacaoRepository, true);

  container.registerClass("ClienteService", ClienteService, true);
  container.registerClass("EstoqueService", EstoqueService, true);
  container.registerClass("NotificacaoService", NotificacaoService, true);
  container.registerClass("PagamentoService", PagamentoService, true);
  container.registerClass("ProdutoService", ProdutoService, true);
  container.registerClass("PedidoService", PedidoService, true);

  return container;
}

module.exports = bootstrapContainer;
