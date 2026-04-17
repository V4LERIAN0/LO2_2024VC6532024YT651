import { Router } from 'express';
import * as usuariosController from '../controllers/usuarios.controller.js';
import { usuarioValidators, idValidator, runValidations } from '../middlewares/validators.js';

const router = Router();


router.get('/', usuariosController.getAllUsuarios);

router.get('/filtro/nombre/:nombre', usuariosController.getUsuariosByNombre);
router.get('/filtro/apellido/:apellido', usuariosController.getUsuariosByApellido);
router.get('/filtro/rol/:rol', usuariosController.getUsuariosByRol);
router.get('/:id', runValidations(idValidator), usuariosController.getUsuarioById);
router.post('/', runValidations(usuarioValidators), usuariosController.createUsuario);
router.put('/:id', runValidations(idValidator), runValidations(usuarioValidators), usuariosController.updateUsuario);
router.delete('/:id', runValidations(idValidator), usuariosController.deleteUsuario);

export default router;