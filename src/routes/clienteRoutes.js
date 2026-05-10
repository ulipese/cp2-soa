const { Router } = require("express");
const ClienteController = require("../controllers/clienteController");

function createClienteRoutes(container) {
  const router = Router();
  const ctrl = new ClienteController(container);

  router.post("/", ctrl.criar);
  router.get("/", ctrl.listar);
  router.get("/:id", ctrl.buscarPorId);

  return router;
}

module.exports = createClienteRoutes;
