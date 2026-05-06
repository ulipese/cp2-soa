// ============================================================
// routes/clienteRoutes.js
// ============================================================
const { Router } = require("express");
const ctrl = require("../controllers/clienteController");
const router = Router();

router.post("/", ctrl.criar);
router.get("/", ctrl.listar);
router.get("/:id", ctrl.buscarPorId);

module.exports = router;
