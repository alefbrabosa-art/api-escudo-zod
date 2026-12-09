const express = require('express'); 
const router = express.Router(); 
const { validarDados } = require('../middleware/validar');
const { alunoSchema } = require('../schemas/escola.schema');
const { listarAlunos, criarAluno, buscarAlunoPorId, atualizarAluno, deletarAluno } = require('../controller/aluno.controller');

router.get('/', listarAlunos);
router.get('/:id', buscarAlunoPorId);
router.post('/', validarDados(alunoSchema), criarAluno);
router.put('/:id', validarDados(alunoSchema), atualizarAluno);
router.delete('/:id', deletarAluno);

module.exports = router;


