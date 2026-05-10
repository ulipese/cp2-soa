class NotificacaoController {
  constructor(container) {
    this.notificacaoService = container.resolve("NotificacaoService");
  }

  listar = (req, res, next) => {
    try {
      return res.status(200).json(this.notificacaoService.listarNotificacoes());
    } catch (err) {
      return next(err);
    }
  };
}

module.exports = NotificacaoController;
