const express = require('express'); 
const router = express.Router(); 
const { validarDados } = require('../middlewares/validar');
const { alunoSchema } = require('../schemas/escola.schema');
const { listarAlunos, criarAluno, buscarAlunoPorId, atualizarAluno, deletarAluno } = require('../controllers/aluno.controller');

router.get('/', listarAlunos);
router.get('/:id', buscarAlunoPorId);
router.post('/', validar(alunoSchema), criarAluno);
router.put('/:id', validar(alunoSchema), atualizarAluno);
router.delete('/:id', deletarAluno);

module.exports = router;
