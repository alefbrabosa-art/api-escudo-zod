const express = require('express'); 
const router = express.Router(); 
const { validarDados } = require('../middleware/validar');
const { cursoSchema } = require('../schemas/escola.schema'); 
const { listarCursos, criarCurso } = require('../controller/curso.controller');

router.get('/', listarCursos); 
router.post('/', validarDados(cursoSchema), criarCurso);

module.exports = router;