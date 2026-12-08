const { z } = require('zod');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();













app.get('/cursos', listarCursos); 
app.post('/cursos', validarDados(cursoSchema), criarCurso);
app.get('/alunos', listarAlunos); 
app.get('/alunos/:id', buscarAlunoPorId);
app.post('/alunos', validarDados(alunoSchema), criarAluno); 
app.put('/alunos/:id', validarDados(alunoSchema), atualizarAluno); 
app.delete('/alunos/:id', deletarAluno);



