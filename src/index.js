import express from 'express';
import dotenv from 'dotenv';

import usuariosRoutes from './routes/usuarios.routes.js';
import comentariosRoutes from './routes/comentarios.routes.js';
import publicacionesRoutes from './routes/publicaciones.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware para poder leer JSON desde Postman.
app.use(express.json());

// Ruta de prueba 
app.get('/', (req, res) => {
  res.json({
    message: 'API funcionando correctamente'
  });
});

// Rutas principales
app.use('/usuarios', usuariosRoutes);
app.use('/comentarios', comentariosRoutes);
app.use('/publicaciones', publicacionesRoutes);

// Middleware para manejar rutas no encontradas.
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Ruta no encontrada'
  });
});

// ERROR HANDLER
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
