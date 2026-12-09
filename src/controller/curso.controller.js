const prisma = require('../config/prisma'); 

const listarCursos = async (req, res) => {
  try {
    const cursos = await prisma.curso.findMany();
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao listar cursos" });
  }
};

const criarCurso = async (req, res) => {
  const resultado = cursoSchema.safeParse(req.body);
  if (!resultado.success) {
    return res.status(400).json({
      erro: "Falha na validação dos dados",
      detalhes: resultado.error.issues.map((erro) => ({
        campo: erro.path[0],
        mensagem: erro.message
      }))
    });
  }

  try {
    const novoCurso = await prisma.curso.create({
      data: req.body
    });
    res.status(201).json(novoCurso);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao criar curso" });
  }
};

module.exports = {
  listarCursos,
  criarCurso
};