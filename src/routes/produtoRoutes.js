const { Router } = require("express");
const ProdutoController = require("../controllers/produtoController");

function createProdutoRoutes(container) {
  const router = Router();
  const ctrl = new ProdutoController(container);

  router.post("/", ctrl.criar);
  router.get("/", ctrl.listar);
  router.get("/:id", ctrl.buscarPorId);

  return router;
}

module.exports = createProdutoRoutes;
