import { Router } from 'express';
import * as publicacionesController from '../controllers/publicaciones.controller.js';
import { idValidator, publicacionValidators, topNValidator, runValidations } from '../middlewares/validators.js';

const router = Router();

router.get('/', publicacionesController.getAllPublicaciones);
router.get('/usuario/:usuarioId', publicacionesController.getPublicacionesByUsuario);
router.get('/top-comentadas/:n', runValidations(topNValidator), publicacionesController.getTopNPublicacionesComentadas);

router.get('/:id', runValidations(idValidator), publicacionesController.getPublicacionById);

router.post('/', runValidations(publicacionValidators), publicacionesController.createPublicacion);
router.put('/:id', runValidations(idValidator), runValidations(publicacionValidators), publicacionesController.updatePublicacion);
router.delete('/:id', runValidations(idValidator), publicacionesController.deletePublicacion);
router.get('/top-comentadas/:n', runValidations(topNValidator), publicacionesController.getTopNPublicacionesComentadas);

export default router;