import { pool } from '../db.js';

export const getAllPublicacionesQuery = async () => {
  const [rows] = await pool.query(`
    SELECT p.publicacionId, p.titulo, p.descripcion, p.usuarioId, u.nombreUsuario
    FROM publicaciones p
    INNER JOIN usuarios u ON p.usuarioId = u.usuarioId
  `);

  return rows;
};

export const getPublicacionByIdQuery = async (id) => {
  const [rows] = await pool.query(`
    SELECT p.publicacionId, p.titulo, p.descripcion, p.usuarioId, u.nombreUsuario
    FROM publicaciones p
    INNER JOIN usuarios u ON p.usuarioId = u.usuarioId
    WHERE p.publicacionId = ?
  `, [id]);

  if (rows.length === 0) {
    const error = new Error('Publicación no encontrada');
    error.statusCode = 404;
    throw error;
  }

  return rows[0];
};

export const getPublicacionesByUsuarioQuery = async (usuarioId) => {
  const [rows] = await pool.query(`
    SELECT publicacionId, titulo, descripcion, usuarioId
    FROM publicaciones
    WHERE usuarioId = ?
  `, [usuarioId]);

  return rows;
};

export const getTopNPublicacionesComentadasQuery = async (n) => {
  const limit = Number(n);

  const [rows] = await pool.query(`
    SELECT 
      p.publicacionId,
      p.titulo,
      COUNT(c.comentarioId) AS cantidadComentarios
    FROM publicaciones p
    LEFT JOIN comentarios c ON p.publicacionId = c.publicacionId
    GROUP BY p.publicacionId, p.titulo
    ORDER BY cantidadComentarios DESC, p.publicacionId ASC
    LIMIT ?
  `, [limit]);

  return rows;
};

export const createPublicacionQuery = async (titulo, descripcion, usuarioId) => {
  const [result] = await pool.query(`
    INSERT INTO publicaciones (titulo, descripcion, usuarioId)
    VALUES (?, ?, ?)
  `, [titulo, descripcion, usuarioId]);

  const [rows] = await pool.query(`
    SELECT * FROM publicaciones WHERE publicacionId = ?
  `, [result.insertId]);

  return rows[0];
};

export const updatePublicacionQuery = async (id, titulo, descripcion, usuarioId) => {
  const [result] = await pool.query(`
    UPDATE publicaciones
    SET titulo = ?, descripcion = ?, usuarioId = ?
    WHERE publicacionId = ?
  `, [titulo, descripcion, usuarioId, id]);

  if (result.affectedRows === 0) {
    const error = new Error('Publicación no encontrada');
    error.statusCode = 404;
    throw error;
  }

  const [rows] = await pool.query(`
    SELECT * FROM publicaciones WHERE publicacionId = ?
  `, [id]);

  return rows[0];
};

export const deletePublicacionQuery = async (id) => {
  const [rows] = await pool.query(`
    SELECT * FROM publicaciones WHERE publicacionId = ?
  `, [id]);

  if (rows.length === 0) {
    const error = new Error('Publicación no encontrada');
    error.statusCode = 404;
    throw error;
  }

  await pool.query(`
    DELETE FROM publicaciones WHERE publicacionId = ?
  `, [id]);

  return {
    message: 'Publicación eliminada correctamente',
    publicacion: rows[0]
  };
};