import { pool } from '../db.js';
import bcrypt from 'bcryptjs';

export const getAllUsuariosQuery = async () => {
  const [rows] = await pool.query(`
    SELECT u.usuarioId, u.rolId, r.rol, u.nombreUsuario, u.nombre, u.apellido
    FROM usuarios u
    INNER JOIN roles r ON u.rolId = r.rolId
  `);

  return rows;
};

export const getUsuarioByIdQuery = async (id) => {
  const [rows] = await pool.query(`
    SELECT u.usuarioId, u.rolId, r.rol, u.nombreUsuario, u.nombre, u.apellido
    FROM usuarios u
    INNER JOIN roles r ON u.rolId = r.rolId
    WHERE u.usuarioId = ?
  `, [id]);

  if (rows.length === 0) {
    const error = new Error('Usuario no encontrado');
    error.statusCode = 404;
    throw error;
  }

  return rows[0];
};

export const getUsuariosByNombreQuery = async (nombre) => {
  const buscar = `%${nombre}%`;

  const [rows] = await pool.query(`
    SELECT u.usuarioId, u.rolId, r.rol, u.nombreUsuario, u.nombre, u.apellido
    FROM usuarios u
    INNER JOIN roles r ON u.rolId = r.rolId
    WHERE u.nombre LIKE ?
  `, [buscar]);

  return rows;
};

export const getUsuariosByApellidoQuery = async (apellido) => {
  const buscar = `%${apellido}%`;

  const [rows] = await pool.query(`
    SELECT u.usuarioId, u.rolId, r.rol, u.nombreUsuario, u.nombre, u.apellido
    FROM usuarios u
    INNER JOIN roles r ON u.rolId = r.rolId
    WHERE u.apellido LIKE ?
  `, [buscar]);

  return rows;
};

export const getUsuariosByRolQuery = async (rol) => {
  const buscar = `%${rol}%`;

  const [rows] = await pool.query(`
    SELECT u.usuarioId, u.rolId, r.rol, u.nombreUsuario, u.nombre, u.apellido
    FROM usuarios u
    INNER JOIN roles r ON u.rolId = r.rolId
    WHERE r.rol LIKE ?
  `, [buscar]);

  return rows;
};

export const createUsuarioQuery = async (rolId, nombreUsuario, clave, nombre, apellido) => {
  const claveHasheada = bcrypt.hashSync(clave, 10);

  const [result] = await pool.query(`
    INSERT INTO usuarios (rolId, nombreUsuario, clave, nombre, apellido)
    VALUES (?, ?, ?, ?, ?)
  `, [rolId, nombreUsuario, claveHasheada, nombre, apellido]);

  const [rows] = await pool.query(`
    SELECT usuarioId, rolId, nombreUsuario, nombre, apellido
    FROM usuarios
    WHERE usuarioId = ?
  `, [result.insertId]);

  return rows[0];
};

export const updateUsuarioQuery = async (id, rolId, nombreUsuario, clave, nombre, apellido) => {
  const claveHasheada = bcrypt.hashSync(clave, 10);

  const [result] = await pool.query(`
    UPDATE usuarios
    SET rolId = ?, nombreUsuario = ?, clave = ?, nombre = ?, apellido = ?
    WHERE usuarioId = ?
  `, [rolId, nombreUsuario, claveHasheada, nombre, apellido, id]);

  if (result.affectedRows === 0) {
    const error = new Error('Usuario no encontrado');
    error.statusCode = 404;
    throw error;
  }

  const [rows] = await pool.query(`
    SELECT usuarioId, rolId, nombreUsuario, nombre, apellido
    FROM usuarios
    WHERE usuarioId = ?
  `, [id]);

  return rows[0];
};

export const deleteUsuarioQuery = async (id) => {
  const [rows] = await pool.query(`
    SELECT usuarioId, rolId, nombreUsuario, nombre, apellido
    FROM usuarios
    WHERE usuarioId = ?
  `, [id]);

  if (rows.length === 0) {
    const error = new Error('Usuario no encontrado');
    error.statusCode = 404;
    throw error;
  }

  await pool.query(`
    DELETE FROM usuarios WHERE usuarioId = ?
  `, [id]);

  return {
    message: 'Usuario eliminado correctamente',
    usuario: rows[0]
  };
};