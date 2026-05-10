const { Router } = require("express");
const NotificacaoController = require("../controllers/notificacaoController");

function createNotificacaoRoutes(container) {
  const router = Router();
  const ctrl = new NotificacaoController(container);

  router.get("/", ctrl.listar);

  return router;
}

module.exports = createNotificacaoRoutes;
