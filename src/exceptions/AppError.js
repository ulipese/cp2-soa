// ============================================================
// exceptions/AppError.js
// Base custom error class for all domain exceptions
// ============================================================

class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

class PedidoNaoEncontradoError extends AppError {
  constructor(id) {
    super(`Pedido com id ${id} não encontrado.`, 404);
  }
}

class ProdutoNaoEncontradoError extends AppError {
  constructor(id) {
    super(`Produto com id ${id} não encontrado.`, 404);
  }
}

class ClienteNaoEncontradoError extends AppError {
  constructor(id) {
    super(`Cliente com id ${id} não encontrado.`, 404);
  }
}

class EstoqueInsuficienteError extends AppError {
  constructor(nomeProduto, disponivel, solicitado) {
    super(
      `Estoque insuficiente para "${nomeProduto}". Disponível: ${disponivel}, solicitado: ${solicitado}.`,
      409
    );
  }
}

class PagamentoRecusadoError extends AppError {
  constructor() {
    super("Pagamento recusado pela operadora. Pedido cancelado.", 402);
  }
}

class PedidoSemItensError extends AppError {
  constructor() {
    super("O pedido deve conter ao menos um item.", 400);
  }
}

class TransicaoStatusInvalidaError extends AppError {
  constructor(atual, solicitado) {
    super(
      `Transição de status inválida: "${atual}" → "${solicitado}".`,
      422
    );
  }
}

module.exports = {
  AppError,
  PedidoNaoEncontradoError,
  ProdutoNaoEncontradoError,
  ClienteNaoEncontradoError,
  EstoqueInsuficienteError,
  PagamentoRecusadoError,
  PedidoSemItensError,
  TransicaoStatusInvalidaError,
};
