// Carga y configura las variables de entorno desde el archivo '.env' en process.env
require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Importa la conexión a la base de datos (se ejecuta para verificar la conexión inicial)
const pool = require('./config/database');

// Importa el enrutador encargado de los endpoints del módulo de usuarios
const usuarioRoutes = require('./routes/UsuarioRoutes');

// Inicializa la aplicación de Express
const app = express();

/**
 * -------------------------------------------------------------
 * CONFIGURACIÓN DE MIDDLEWARES GLOBALES
 * -------------------------------------------------------------
 */

// Habilita el mecanismo CORS (Cross-Origin Resource Sharing) para permitir peticiones desde otros servidores/puertos
app.use(cors());

// Middleware encargado de analizar y entender las peticiones entrantes que contienen formato JSON (req.body)
app.use(express.json());

// Middleware para decodificar datos enviados a través de formularios HTML clásicos (URL-encoded)
app.use(express.urlencoded({ extended: true }));

// Sirve archivos estáticos (imágenes, CSS, HTML) ubicados en la carpeta pública del proyecto ('public')
app.use(express.static('public'));

/**
 * -------------------------------------------------------------
 * VINCULACIÓN DE LAS RUTAS DE LA API
 * -------------------------------------------------------------
 */

// Enlaza las rutas de usuarios bajo el prefijo global '/api' (Ej: /api/usuarios, /api/usuarios/login)
app.use('/api', usuarioRoutes);

/**
 * -------------------------------------------------------------
 * ARRANQUE DEL SERVIDOR WEB
 * -------------------------------------------------------------
 */

// Define el puerto del servidor utilizando las variables de entorno o el puerto 3000 por defecto
const PORT = process.env.PORT || 3000;

// Configura la aplicación para escuchar peticiones entrantes en el puerto asignado
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});

// Exporta la instancia de la aplicación (útil para pruebas unitarias o integraciones posteriores)
module.exports = app;

