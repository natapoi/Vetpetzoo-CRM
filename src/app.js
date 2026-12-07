// Carga y configura las variables de entorno desde el archivo '.env' en process.env
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

// Importa la conexión a la base de datos (se ejecuta para verificar la conexión inicial)
const pool = require('./config/database');

// Importa el enrutador encargado de los endpoints del módulo de usuarios
const usuarioRoutes = require('./routes/UsuarioRoutes');
const clienteRoutes = require('./routes/ClienteRoutes');
const mascotaRoutes = require('./routes/MascotaRoutes');
const veterinarioRoutes = require('./routes/VeterinarioRoutes');
const citaRoutes = require('./routes/CitasRoutes');
const HistorialClinicoRoutes = require('./routes/HistorialClinicoRoutes');
const VacunasRoutes = require('./routes/VacunasRoutes');
const VacunaMascotaRoutes = require('./routes/VacunaMascotaRoutes');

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
app.use(express.static(path.join(__dirname, '../public')));

/**
 * -------------------------------------------------------------
 * VINCULACIÓN DE LAS RUTAS DE LA API
 * -------------------------------------------------------------
 */

// Enlaza las rutas de usuarios bajo el prefijo global '/api' (Ej: /api/usuarios, /api/usuarios/login)
app.use('/api', usuarioRoutes);
app.use('/api', clienteRoutes);
app.use('/api', mascotaRoutes);
app.use('/api', veterinarioRoutes);
app.use('/api', citaRoutes);
app.use('/api', HistorialClinicoRoutes);
app.use('/api', VacunasRoutes);
app.use('/api', VacunaMascotaRoutes);


/**
 * -------------------------------------------------------------
 * ARRANQUE DEL SERVIDOR WEB
 * -------------------------------------------------------------
 */

// Define el puerto del servidor utilizando las variables de entorno o el puerto 3000 por defecto
const PORT = process.env.PORT || 3000;

// Configura la aplicación para escuchar peticiones entrantes en el puerto asignado
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});

// Exporta la instancia de la aplicación (útil para pruebas unitarias o integraciones posteriores)
module.exports = app;

