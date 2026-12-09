const prisma = require('../config/prisma');

const listarAlunos = async (req, res) => {
  try {
    const alunos = await prisma.aluno.findMany();
    res.json(alunos);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao listar alunos" });
  }
};

const criarAluno = async (req, res) => {
  const resultado = alunoSchema.safeParse(req.body);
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
    const novoAluno = await prisma.aluno.create({
      data: req.body
    });
    res.status(201).json(novoAluno);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao criar aluno" });
  }
};

const buscarAlunoPorId = async (req, res) => {
  const { id } = req.params;

  try {
    const aluno = await prisma.aluno.findUnique({
      where: { id: parseInt(id) }
    });

    if (!aluno) {
      return res.status(404).json({ mensagem: 'Aluno não encontrado.' });
    }

    return res.status(200).json(aluno);
  } catch (erro) {
    console.error('Erro ao buscar aluno:', erro);
    return res.status(500).json({ mensagem: 'Erro interno do servidor.' });
  }
};

const atualizarAluno = async (req, res) => {
  const { id } = req.params;
  const resultado = alunoSchema.safeParse(req.body);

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
    const alunoAtualizado = await prisma.aluno.update({
      where: { id: parseInt(id) },
      data: req.body
    });
    res.json(alunoAtualizado);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao atualizar aluno" });
  }
};

const deletarAluno = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.aluno.delete({
      where: { id: parseInt(id) }
    });
    res.status(200).json({ mensagem: 'Aluno excluído com sucesso.' });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao excluir aluno" });
  }
};

module.exports = {
  listarAlunos,
  criarAluno,
  buscarAlunoPorId,
  atualizarAluno,
  deletarAluno
};

