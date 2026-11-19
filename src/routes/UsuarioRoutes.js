const express = require('express');
const router = express.Router();

// Importación del controlador que contiene la lógica de negocio para los usuarios
const UsuarioController = require('../controllers/UsuarioController');
const verificarToken = require('../middlewares/authMiddleware');
const verificarRol = require('../middlewares/roleMiddleware');

// Mensaje de depuración en consola para verificar que el controlador se importe correctamente como un objeto
console.log("=== comprobando ===", UsuarioController);

/**
 * -------------------------------------------------------------
 * RUTAS DEL MÓDULO DE USUARIOS (Prefijo global configurado: /api)
 * -------------------------------------------------------------
 */

/**
 * @route   POST /api/usuarios
 * @desc    Registrar un nuevo usuario en el sistema
 * @access  Público / Administrador 
 */
router.post('/usuarios', UsuarioController.registrarUsuario);

/**
 * @route   GET /api/usuarios
 * @desc    Obtener la lista completa de todos los usuarios registrados
 * @access  Privado
 */
router.get('/usuarios', verificarToken, verificarRol('ADMIN'), UsuarioController.listarUsuario);

/**
 * @route   GET /api/usuarios/:idUsuario
 * @desc    Buscar y obtener los detalles de un usuario específico por su ID
 * @param   {string/int} idUsuario - Identificador único del usuario enviado en la URL
 * @access  Privado
 */
router.get('/usuarios/:idUsuario', verificarToken, verificarRol('ADMIN'), UsuarioController.buscarUsuarioporId);
    
/**
 * @route   PUT /api/usuarios/:idUsuario
 * @desc    Actualizar de forma completa los datos de un usuario existente
 * @param   {string/int} idUsuario - Identificador único del usuario a modificar
 * @access  Privado
 */
router.put('/usuarios/:idUsuario',verificarToken, verificarRol('ADMIN'), UsuarioController.modificarUsuario);

/**
 * @route   PATCH /api/usuarios/:idUsuario
 * @desc    Desactivar un usuario (cambiar su estado a inactivo) sin borrarlo de la base de datos
 * @param   {string/int} idUsuario - Identificador único del usuario a desactivar
 * @access  Privado
 */
router.patch('/usuarios/:idUsuario', verificarToken,verificarRol('ADMIN'), UsuarioController.desactivarUsuario);

/**
 * @route   POST /api/usuarios/login
 * @desc    Autenticar un usuario en el sistema y generar su Token JWT
 * @access  Público
 */
router.post('/usuarios/login', UsuarioController.iniciarSesion);

// Exportación del enrutador para ser conectado en el archivo principal (app.js / index.js)
module.exports = router;
