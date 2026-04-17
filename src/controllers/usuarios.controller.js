import * as usuariosService from '../services/usuarios.service.js';

export const getAllUsuarios = async (req, res, next) => {
  try {
    const result = await usuariosService.getAllUsuariosQuery();
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getUsuarioById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await usuariosService.getUsuarioByIdQuery(id);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getUsuariosByNombre = async (req, res, next) => {
  try {
    const { nombre } = req.params;
    const result = await usuariosService.getUsuariosByNombreQuery(nombre);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getUsuariosByApellido = async (req, res, next) => {
  try {
    const { apellido } = req.params;
    const result = await usuariosService.getUsuariosByApellidoQuery(apellido);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getUsuariosByRol = async (req, res, next) => {
  try {
    const { rol } = req.params;
    const result = await usuariosService.getUsuariosByRolQuery(rol);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const createUsuario = async (req, res, next) => {
  try {
    const { rolId, nombreUsuario, clave, nombre, apellido } = req.body;

    const newUsuario = await usuariosService.createUsuarioQuery(
      rolId,
      nombreUsuario,
      clave,
      nombre,
      apellido
    );

    res.status(201).json(newUsuario);
  } catch (err) {
    return next(err);
  }
};

export const updateUsuario = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rolId, nombreUsuario, clave, nombre, apellido } = req.body;

    const updatedUsuario = await usuariosService.updateUsuarioQuery(
      id,
      rolId,
      nombreUsuario,
      clave,
      nombre,
      apellido
    );

    res.json(updatedUsuario);
  } catch (err) {
    return next(err);
  }
};

export const deleteUsuario = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await usuariosService.deleteUsuarioQuery(id);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};