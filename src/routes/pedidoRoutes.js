const { Router } = require("express");
const PedidoController = require("../controllers/pedidoController");

function createPedidoRoutes(container) {
  const router = Router();
  const ctrl = new PedidoController(container);

  router.post("/", ctrl.criar);
  router.get("/", ctrl.listar);
  router.get("/:id", ctrl.buscarPorId);
  router.put("/:id/status", ctrl.atualizarStatus);
  router.get("/:id/notificacoes", ctrl.listarNotificacoesDoPedido);

  return router;
}

module.exports = createPedidoRoutes;
