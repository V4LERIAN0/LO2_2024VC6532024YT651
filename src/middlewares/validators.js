import { body, param, validationResult } from 'express-validator';

export const runValidations = (validations) => {
  return async (req, res, next) => {
    for (const validation of validations) {
      await validation.run(req);
    }

    const errors = validationResult(req);

    if (errors.isEmpty()) {
      return next();
    }

    return res.status(400).json({
      status: 'error',
      errors: errors.array()
    });
  };
};

export const idValidator = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('El id debe ser un número entero mayor a 0')
];

// Validador para TOP N
export const topNValidator = [
  param('n')
    .isInt({ min: 1 })
    .withMessage('n debe ser un número entero mayor a 0')
];

// usuarios
export const usuarioValidators = [
  body('rolId')
    .isInt({ min: 1 })
    .withMessage('rolId debe ser un número entero válido'),

  body('nombreUsuario')
    .trim()
    .notEmpty()
    .withMessage('nombreUsuario es obligatorio'),

  body('clave')
    .trim()
    .isLength({ min: 6 })
    .withMessage('clave debe tener al menos 6 caracteres'),

  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('nombre es obligatorio'),

  body('apellido')
    .trim()
    .notEmpty()
    .withMessage('apellido es obligatorio')
];

// publicaciones
export const publicacionValidators = [
  body('titulo')
    .trim()
    .notEmpty()
    .withMessage('titulo es obligatorio'),

  body('descripcion')
    .trim()
    .notEmpty()
    .withMessage('descripcion es obligatoria'),

  body('usuarioId')
    .isInt({ min: 1 })
    .withMessage('usuarioId debe ser un número entero válido')
];

// comentarios
export const comentarioValidators = [
  body('publicacionId')
    .isInt({ min: 1 })
    .withMessage('publicacionId debe ser un número entero válido'),

  body('comentario')
    .trim()
    .notEmpty()
    .withMessage('comentario es obligatorio'),

  body('usuarioId')
    .isInt({ min: 1 })
    .withMessage('usuarioId debe ser un número entero válido')
];