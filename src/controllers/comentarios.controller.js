import * as comentariosService from '../services/comentarios.service.js';

export const getAllComentarios = async (req, res, next) => {
  try {
    const result = await comentariosService.getAllComentariosQuery();
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getComentarioById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await comentariosService.getComentarioByIdQuery(id);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getComentariosByPublicacion = async (req, res, next) => {
  try {
    const { publicacionId } = req.params;
    const result = await comentariosService.getComentariosByPublicacionQuery(publicacionId);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getComentariosByUsuario = async (req, res, next) => {
  try {
    const { usuarioId } = req.params;
    const result = await comentariosService.getComentariosByUsuarioQuery(usuarioId);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const createComentario = async (req, res, next) => {
  try {
    const { publicacionId, comentario, usuarioId } = req.body;

    const newComentario = await comentariosService.createComentarioQuery(
      publicacionId,
      comentario,
      usuarioId
    );

    res.status(201).json(newComentario);
  } catch (err) {
    return next(err);
  }
};

export const updateComentario = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { publicacionId, comentario, usuarioId } = req.body;

    const updatedComentario = await comentariosService.updateComentarioQuery(
      id,
      publicacionId,
      comentario,
      usuarioId
    );

    res.json(updatedComentario);
  } catch (err) {
    return next(err);
  }
};

export const deleteComentario = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await comentariosService.deleteComentarioQuery(id);
    res.json(result);
  } catch (err) {
    return next(err);
  }
};