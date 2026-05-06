// ============================================================
// server.js
// Entry point — starts the HTTP server
// ============================================================

const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🚀 Sistema de Pedidos rodando em http://localhost:${PORT}`);
  console.log(`\nEndpoints disponíveis:`);
  console.log(`  GET    /`);
  console.log(`  POST   /pedidos`);
  console.log(`  GET    /pedidos`);
  console.log(`  GET    /pedidos/:id`);
  console.log(`  PUT    /pedidos/:id/status`);
  console.log(`  GET    /pedidos/:id/notificacoes`);
  console.log(`  GET    /produtos`);
  console.log(`  POST   /produtos`);
  console.log(`  GET    /produtos/:id`);
  console.log(`  GET    /clientes`);
  console.log(`  POST   /clientes`);
  console.log(`  GET    /clientes/:id`);
  console.log(`  GET    /notificacoes\n`);
});
