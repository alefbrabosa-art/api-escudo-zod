const validarDados = (schema) => {
  return (req, res, next) => {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
      const errosAmigaveis = resultado.error.issues.map((erro) => ({
        campo: erro.path.join("."),
        mensagem: erro.message,
      }));

      return res.status(400).json({
        erro: "Falha na validação dos dados",
        detalhes: errosAmigaveis,
      });
    }

    req.body = resultado.data;
    next();
  };
};

module.exports = { validarDados };