import * as publicacionesService from '../services/publicaciones.service.js';

export const getAllPublicaciones = async (req, res, next) => {
  try {
    const result = await publicacionesService.getAllPublicacionesQuery();
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getPublicacionById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await publicacionesService.getPublicacionByIdQuery(id);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getPublicacionesByUsuario = async (req, res, next) => {
  try {
    const { usuarioId } = req.params;
    const result = await publicacionesService.getPublicacionesByUsuarioQuery(usuarioId);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const createPublicacion = async (req, res, next) => {
  try {
    const { titulo, descripcion, usuarioId } = req.body;

    const newPublicacion = await publicacionesService.createPublicacionQuery(
      titulo,
      descripcion,
      usuarioId
    );

    res.status(201).json(newPublicacion);
  } catch (err) {
    return next(err);
  }
};

export const updatePublicacion = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, usuarioId } = req.body;

    const updatedPublicacion = await publicacionesService.updatePublicacionQuery(
      id,
      titulo,
      descripcion,
      usuarioId
    );

    res.json(updatedPublicacion);
  } catch (err) {
    return next(err);
  }
};

export const deletePublicacion = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await publicacionesService.deletePublicacionQuery(id);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getTopNPublicacionesComentadas = async (req, res, next) => {
  try {
    const { n } = req.params;
    const result = await publicacionesService.getTopNPublicacionesComentadasQuery(n);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};