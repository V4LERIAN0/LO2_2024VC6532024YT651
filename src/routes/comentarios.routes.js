import { Router } from 'express';
import * as comentariosController from '../controllers/comentarios.controller.js';
import { comentarioValidators, idValidator, runValidations } from '../middlewares/validators.js';

const router = Router();

router.get('/', comentariosController.getAllComentarios);
router.get('/publicacion/:publicacionId', comentariosController.getComentariosByPublicacion);
router.get('/usuario/:usuarioId', comentariosController.getComentariosByUsuario);
router.get('/:id', runValidations(idValidator), comentariosController.getComentarioById);
router.post('/', runValidations(comentarioValidators), comentariosController.createComentario);
router.put('/:id', runValidations(idValidator), runValidations(comentarioValidators), comentariosController.updateComentario);
router.delete('/:id', runValidations(idValidator), comentariosController.deleteComentario);

export default router;