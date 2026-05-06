// ============================================================
// routes/pedidoRoutes.js
// ============================================================
const { Router } = require("express");
const ctrl = require("../controllers/pedidoController");
const router = Router();

router.post("/", ctrl.criar);
router.get("/", ctrl.listar);
router.get("/:id", ctrl.buscarPorId);
router.put("/:id/status", ctrl.atualizarStatus);
router.get("/:id/notificacoes", ctrl.listarNotificacoesDoPedido);

module.exports = router;
