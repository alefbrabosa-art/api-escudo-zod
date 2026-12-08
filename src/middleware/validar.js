const validarDados = (schema) => {
  return (req, res, next) => {
    const resultado = schema.safeParse(req.body);

    if (!resultado.success) {
        const errosamigaveis = resultado.error.issues.map((erro) => ({
            campo: erro.path[0],
            mensagem: erro.message
        }));

        return res.status(400).json({
            erro: "Falha na validação dos dados",
            detalhes: errosamigaveis
        });
    }

    next();
  };
};

module.exports = { validarDados };