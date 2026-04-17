import { pool } from '../db.js';

export const getAllComentariosQuery = async () => {
  const [rows] = await pool.query(`
    SELECT c.comentarioId, c.publicacionId, c.comentario, c.usuarioId, u.nombreUsuario
    FROM comentarios c
    INNER JOIN usuarios u ON c.usuarioId = u.usuarioId
  `);

  return rows;
};

export const getComentarioByIdQuery = async (id) => {
  const [rows] = await pool.query(`
    SELECT * FROM comentarios WHERE comentarioId = ?
  `, [id]);

  if (rows.length === 0) {
    const error = new Error('Comentario no encontrado');
    error.statusCode = 404;
    throw error;
  }

  return rows[0];
};

export const getComentariosByPublicacionQuery = async (publicacionId) => {
  const [rows] = await pool.query(`
    SELECT comentarioId, publicacionId, comentario, usuarioId
    FROM comentarios
    WHERE publicacionId = ?
  `, [publicacionId]);

  return rows;
};

export const getComentariosByUsuarioQuery = async (usuarioId) => {
  const [rows] = await pool.query(`
    SELECT comentarioId, publicacionId, comentario, usuarioId
    FROM comentarios
    WHERE usuarioId = ?
  `, [usuarioId]);

  return rows;
};

export const createComentarioQuery = async (publicacionId, comentario, usuarioId) => {
  const [result] = await pool.query(`
    INSERT INTO comentarios (publicacionId, comentario, usuarioId)
    VALUES (?, ?, ?)
  `, [publicacionId, comentario, usuarioId]);

  const [rows] = await pool.query(`
    SELECT * FROM comentarios WHERE comentarioId = ?
  `, [result.insertId]);

  return rows[0];
};

export const updateComentarioQuery = async (id, publicacionId, comentario, usuarioId) => {
  const [result] = await pool.query(`
    UPDATE comentarios
    SET publicacionId = ?, comentario = ?, usuarioId = ?
    WHERE comentarioId = ?
  `, [publicacionId, comentario, usuarioId, id]);

  if (result.affectedRows === 0) {
    const error = new Error('Comentario no encontrado');
    error.statusCode = 404;
    throw error;
  }

  const [rows] = await pool.query(`
    SELECT * FROM comentarios WHERE comentarioId = ?
  `, [id]);

  return rows[0];
};

export const deleteComentarioQuery = async (id) => {
  const [rows] = await pool.query(`
    SELECT * FROM comentarios WHERE comentarioId = ?
  `, [id]);

  if (rows.length === 0) {
    const error = new Error('Comentario no encontrado');
    error.statusCode = 404;
    throw error;
  }

  await pool.query(`
    DELETE FROM comentarios WHERE comentarioId = ?
  `, [id]);

  return {
    message: 'Comentario eliminado correctamente',
    comentario: rows[0]
  };
};