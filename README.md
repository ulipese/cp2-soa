# 🍔 Sistema de Pedidos — CP2 FIAP 3ESPY 2026

> Implementação da arquitetura proposta no CP1, aplicando separação de responsabilidades, arquitetura em camadas, regras de negócio e APIs REST.

---

## 👥 Integrantes

| Nome | RM |
|------|----|
| (nome do integrante 1) | RM000000 |
| (nome do integrante 2) | RM000000 |
| (nome do integrante 3) | RM000000 |

**Turma:** 3ESPY — 2026  
**Professora:** Damiana Costa

---

## 📋 Descrição do Sistema

Sistema de gerenciamento de pedidos de um serviço de delivery, composto pelos domínios:

- **Pedido** — criação e ciclo de vida do pedido
- **Produto** — catálogo de itens disponíveis
- **Estoque** — controle e reserva de estoque
- **Pagamento** — processamento simulado de pagamentos
- **Notificação** — registro de eventos do sistema
- **Cliente** — base de clientes

O sistema implementa o fluxo completo de um pedido:

```
CRIADO → AGUARDANDO_PAGAMENTO → PAGO → FINALIZADO
                             ↘ CANCELADO
```

---

## 🛠 Tecnologias Utilizadas

| Tecnologia | Versão | Uso |
|---|---|---|
| Node.js | 18+ | Runtime |
| Express | 4.18 | Framework HTTP / REST |
| UUID | 9.x | Geração de IDs |
| Nodemon | 3.x | Hot-reload em desenvolvimento |

> **Persistência:** armazenamento em memória (in-memory), sem necessidade de banco de dados externo. Os dados são pré-populados com os clientes e produtos do script SQL do enunciado.

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js 18 ou superior
- npm 8 ou superior

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/cp2-sistema-pedidos.git
cd cp2-sistema-pedidos

# 2. Instale as dependências
npm install

# 3. Inicie o servidor
npm start
# ou, com hot-reload:
npm run dev
```

O servidor inicia em: **http://localhost:3000**

---

## 📡 Lista de Endpoints

### Health Check

| Método | Rota | Descrição | Status |
|--------|------|-----------|--------|
| GET | `/` | Verifica se a API está no ar | 200 |

### Pedidos

| Método | Rota | Descrição | Status de sucesso |
|--------|------|-----------|-------------------|
| POST | `/pedidos` | Cria um novo pedido (executa fluxo completo) | 201 |
| GET | `/pedidos` | Lista todos os pedidos | 200 |
| GET | `/pedidos/:id` | Busca pedido por ID | 200 |
| PUT | `/pedidos/:id/status` | Atualiza status manualmente | 200 |
| GET | `/pedidos/:id/notificacoes` | Lista notificações de um pedido | 200 |

### Produtos

| Método | Rota | Descrição | Status de sucesso |
|--------|------|-----------|-------------------|
| GET | `/produtos` | Lista todos os produtos | 200 |
| GET | `/produtos/:id` | Busca produto por ID | 200 |
| POST | `/produtos` | Cadastra novo produto | 201 |

### Clientes

| Método | Rota | Descrição | Status de sucesso |
|--------|------|-----------|-------------------|
| GET | `/clientes` | Lista todos os clientes | 200 |
| GET | `/clientes/:id` | Busca cliente por ID | 200 |
| POST | `/clientes` | Cadastra novo cliente | 201 |

### Notificações

| Método | Rota | Descrição | Status de sucesso |
|--------|------|-----------|-------------------|
| GET | `/notificacoes` | Lista todas as notificações do sistema | 200 |

---

## 🔧 Exemplos de Requisições

### Criar Pedido

```http
POST /pedidos
Content-Type: application/json

{
  "cliente_id": 1,
  "forma_pagamento": "CARTAO_CREDITO",
  "itens": [
    { "produto_id": 1, "quantidade": 2 },
    { "produto_id": 3, "quantidade": 1 }
  ]
}
```

**Resposta (201):**
```json
{
  "id": 1,
  "cliente_id": 1,
  "valor_total": 77.80,
  "status": "FINALIZADO",
  "data_criacao": "2026-05-10T10:00:00.000Z",
  "itens": [
    { "produto_id": 1, "quantidade": 2, "preco_unitario": 32.90, "subtotal": 65.80 },
    { "produto_id": 3, "quantidade": 1, "preco_unitario": 12.00, "subtotal": 12.00 }
  ]
}
```

**Resposta (402 — pagamento recusado):**
```json
{
  "erro": "PagamentoRecusadoError",
  "mensagem": "Pagamento recusado pela operadora. Pedido cancelado."
}
```

### Atualizar Status

```http
PUT /pedidos/1/status
Content-Type: application/json

{ "status": "CANCELADO" }
```

### Cadastrar Produto

```http
POST /produtos
Content-Type: application/json

{
  "nome": "Suco Natural",
  "descricao": "Suco de laranja 500ml",
  "preco": 9.90,
  "quantidade_estoque": 15
}
```

---

## 🏗 Arquitetura do Sistema

### Diagrama de Camadas

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (HTTP)                        │
└──────────────────────┬──────────────────────────────────┘
                       │ REST / JSON
┌──────────────────────▼──────────────────────────────────┐
│              CAMADA DE ROTAS (routes/)                  │
│   pedidoRoutes │ produtoRoutes │ clienteRoutes │ ...    │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│            CAMADA DE CONTROLLERS (controllers/)         │
│   pedidoController │ produtoController │ clienteCtrl   │
│   • Recebe e valida HTTP input                          │
│   • Delega ao Service                                   │
│   • Formata HTTP response                               │
│   • NÃO contém regras de negócio                        │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│             CAMADA DE SERVICES (services/)              │
│                                                         │
│   pedidoService ──────── orquestra ──────────────────┐  │
│       │                                              │  │
│   estoqueService    pagamentoService   notificacao   │  │
│       │                  │             Service       │  │
│   (valida/reduz       (processa/       (registra     │  │
│    estoque)           simula)          eventos)      │  │
│                                                      │  │
│   produtoService    clienteService ◄─────────────────┘  │
│                                                         │
│   • Contém TODAS as regras de negócio                   │
│   • Coordena múltiplos repositórios                     │
│   • Lança exceções de domínio                           │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│           CAMADA DE REPOSITÓRIOS (repositories/)        │
│   pedidoRepo │ produtoRepo │ clienteRepo │ pagtoRepo   │
│   • Único ponto de acesso aos dados                     │
│   • Abstrai o mecanismo de persistência                 │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│              PERSISTÊNCIA (database/)                   │
│            inMemoryDatabase.js                          │
│   (substituível por banco SQL sem alterar services)     │
└─────────────────────────────────────────────────────────┘
```

### Diagrama de Fluxo — Criação de Pedido

```
POST /pedidos
     │
     ▼
pedidoController.criar()
     │
     ▼
pedidoService.criarPedido()
     │
     ├─► clienteService.buscarClientePorId()      ← valida cliente
     │
     ├─► estoqueService.verificarDisponibilidade() ← checa estoque
     │
     ├─► calcula valor total via produtoRepository
     │
     ├─► pedidoRepository.create()                ← persiste pedido [CRIADO]
     │
     ├─► pedidoRepository.updateStatus(AGUARDANDO_PAGAMENTO)
     │
     ├─► notificacaoService.notificarPedidoCriado()
     │
     ├─► estoqueService.reduzirEstoque()           ← reserva estoque
     │
     ├─► pagamentoService.processarPagamento()
     │        │
     │   APROVADO ──► updateStatus(PAGO)
     │        │       notificarPagamentoAprovado()
     │        │       updateStatus(FINALIZADO)
     │        │       notificarPedidoFinalizado()
     │        │
     │   RECUSADO ──► restaurarEstoque()
     │                updateStatus(CANCELADO)
     │                notificarPedidoCancelado()
     │                throw PagamentoRecusadoError (402)
     │
     ▼
  201 / 402
```

---

## 🔀 Como as Responsabilidades Foram Separadas

### Controller
Responsável **exclusivamente** pela camada HTTP: lê o `req`, chama o service adequado e escreve o `res`. Nenhuma regra de negócio, nenhum acesso direto ao banco.

### Service
Contém **toda a lógica de domínio**. O `pedidoService` é o orquestrador central, mas cada responsabilidade específica foi extraída para seu próprio service: `estoqueService`, `pagamentoService` e `notificacaoService`. Isso garante baixo acoplamento e alta coesão.

### Repository
Único ponto de contato com a camada de dados. Os services nunca acessam o `inMemoryDatabase` diretamente — sempre passam pelo repository. Essa separação permite trocar o mecanismo de persistência (para PostgreSQL, por exemplo) sem alterar nenhum service.

### Exceptions
Erros de domínio são representados por classes específicas (`EstoqueInsuficienteError`, `PagamentoRecusadoError`, etc.), lançadas nos services e capturadas pelo middleware `errorHandler`, que os converte em respostas HTTP padronizadas.

---

## ❓ Perguntas Discursivas

### 1. Como a comunicação entre os componentes do sistema foi organizada no código?

A comunicação entre os componentes foi organizada seguindo o princípio de responsabilidade única e baixo acoplamento, por meio de uma arquitetura em três camadas: **Controller → Service → Repository**.

O `pedidoService` atua como orquestrador do fluxo de criação de pedido, mas **não acumula todas as responsabilidades em si mesmo**. Cada domínio possui seu próprio service especializado:

- **`estoqueService`** — sabe verificar disponibilidade e reduzir/restaurar estoque, consumindo o `produtoRepository`.
- **`pagamentoService`** — processa o pagamento de forma simulada, registra o resultado no `pagamentoRepository` e lança `PagamentoRecusadoError` se reprovado.
- **`notificacaoService`** — registra eventos relevantes (aprovação, cancelamento, finalização) no `notificacaoRepository` e imprime no console.
- **`clienteService`** e **`produtoService`** — encapsulam a lógica de consulta e validação de suas respectivas entidades.

O `pedidoService` **chama cada um desses services em sequência**, passando apenas os dados necessários. Não existe chamada direta entre, por exemplo, `estoqueService` e `notificacaoService` — toda a coordenação passa pelo orquestrador. Isso mantém as dependências explícitas, testáveis e fáceis de substituir.

### 2. Se o componente de pagamento ficasse indisponível em um cenário real, qual seria o impacto na sua arquitetura? Como sua solução poderia evoluir para reduzir esse impacto?

**Impacto imediato:** Na arquitetura atual, a chamada a `pagamentoService.processarPagamento()` é **síncrona e bloqueante**. Se o serviço de pagamento estivesse indisponível (timeout, erro de rede, queda da operadora), o pedido ficaria preso em `AGUARDANDO_PAGAMENTO`, o estoque já teria sido reservado e o cliente não receberia feedback. Além disso, uma exceção não tratada poderia deixar o pedido em estado inconsistente.

**Como evoluir:**

1. **Comunicação assíncrona com filas de mensagens (ex: RabbitMQ, Kafka, SQS):** Em vez de chamar o pagamento diretamente, o `pedidoService` publicaria um evento `PagamentoSolicitado` em uma fila. O componente de pagamento consumiria essa fila de forma independente e, ao concluir, publicaria `PagamentoAprovado` ou `PagamentoRecusado`. O pedido avançaria de status ao receber o evento.

2. **Circuit Breaker (ex: biblioteca `opossum`):** Detectar falhas repetidas no serviço de pagamento e abrir o circuito automaticamente, retornando erro imediato ao invés de aguardar timeout, protegendo os demais serviços.

3. **Retry com backoff exponencial:** Em caso de falha temporária, tentar reprocessar o pagamento após intervalos crescentes, sem bloquear o fluxo principal.

4. **Idempotência:** Garantir que reenvios da mesma solicitação de pagamento não gerem cobranças duplicadas, usando um identificador único por tentativa.

Essas evoluções são possíveis na arquitetura atual justamente porque o `pagamentoService` já é **isolado** — qualquer mudança em como ele se comunica com o mundo externo não impacta os demais serviços.

---

## 📂 Estrutura de Pastas

```
cp2-sistema-pedidos/
├── src/
│   ├── app.js                         # Configuração do Express
│   ├── server.js                      # Entry point
│   ├── database/
│   │   └── inMemoryDatabase.js        # Store em memória + seed
│   ├── exceptions/
│   │   └── AppError.js                # Hierarquia de erros de domínio
│   ├── middlewares/
│   │   └── errorHandler.js            # Handler centralizado de erros
│   ├── repositories/
│   │   ├── clienteRepository.js
│   │   ├── notificacaoRepository.js
│   │   ├── pagamentoRepository.js
│   │   ├── pedidoRepository.js
│   │   └── produtoRepository.js
│   ├── services/
│   │   ├── clienteService.js
│   │   ├── estoqueService.js
│   │   ├── notificacaoService.js
│   │   ├── pagamentoService.js
│   │   ├── pedidoService.js           # Orquestrador principal
│   │   └── produtoService.js
│   ├── controllers/
│   │   ├── clienteController.js
│   │   ├── notificacaoController.js
│   │   ├── pedidoController.js
│   │   └── produtoController.js
│   └── routes/
│       ├── clienteRoutes.js
│       ├── notificacaoRoutes.js
│       ├── pedidoRoutes.js
│       └── produtoRoutes.js
├── .gitignore
├── package.json
└── README.md
```
