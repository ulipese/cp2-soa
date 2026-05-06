// ============================================================
// routes/notificacaoRoutes.js
// ============================================================
const { Router } = require("express");
const ctrl = require("../controllers/notificacaoController");
const router = Router();

router.get("/", ctrl.listar);

module.exports = router;
