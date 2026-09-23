// Importación de la capa de servicios que maneja la lógica de negocio de usuarios
const usuarioService = require('../services/UsuarioService');

/**
 * @desc    Controlador para gestionar las peticiones HTTP del módulo de Usuarios.
 *          Actúa como intermediario entre las rutas de la API y la lógica de servicios.
 */

/**
 * @desc    Registrar un nuevo usuario
 * @route   POST /api/usuarios
 * @param   {Object} req - Objeto de petición HTTP (los datos del usuario vienen en req.body)
 * @param   {Object} res - Objeto de respuesta HTTP
 * @returns {Object} JSON con mensaje de éxito y el ID asignado por la base de datos (201) o error (400)
 */
const registrarUsuario = async (req, res) => {
    try { 
        // Llama al servicio enviando los datos recibidos del cliente
        const resultado = await usuarioService.registrarUsuario(req.body);
        
        // Retorna respuesta exitosa con el idUsuario auto-incremental generado
        res.status(201).json({ 
            message: 'Usuario registrado exitosamente',
            idUsuario: resultado.insertId 
        });

    } catch (error) {
        console.error(error); // Imprime el error real en la terminal para depuración
        res.status(400).json({
            message: 'Error al registrar usuario'
        });
    }
};

/**
 * @desc    Obtener la lista de todos los usuarios
 * @route   GET /api/usuarios
 * @returns {Array} Arreglo JSON con todos los usuarios (200) o error en el servidor (500)
 */
const listarUsuario = async (req, res) => {
    try {
        // Solicita al servicio la lista completa de usuarios
        const usuarios = await usuarioService.listarUsuario();
        res.status(200).json(usuarios);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error al obtener usuarios'
        });
    }
};

/**
 * @desc    Buscar un usuario específico utilizando su ID
 * @route   GET /api/usuarios/:idUsuario
 * @param   {string/int} req.params.idUsuario - Parámetro dinámico extraído de la URL
 * @returns {Object} JSON con los datos del usuario (200) o mensaje de no encontrado (404)
 */
const buscarUsuarioporId = async (req, res) => {
    const { idUsuario } = req.params; // Extrae el ID enviado en la ruta

    try {
        // Solicita la información del usuario correspondiente al ID
        const usuario = await usuarioService.buscarUsuarioporId(idUsuario);
        res.status(200).json(usuario);
    } catch (error) {
        console.error(error);
        res.status(404).json({
            message: 'Usuario no encontrado'
        });
    }
};

/**
 * @desc    Actualizar por completo la información de un usuario
 * @route   PUT /api/usuarios/:idUsuario
 * @param   {string/int} req.params.idUsuario - ID del usuario enviado en la URL
 * @param   {Object} req.body - Objeto con los nuevos datos actualizados del usuario
 * @returns {Object} JSON confirmando la actualización exitosa (200) o error (404)
 */
const modificarUsuario = async (req, res) => {
    try {
        // Envía el ID y el cuerpo con la nueva información a la capa de servicios
        await usuarioService.modificarUsuario(req.params.idUsuario, req.body);
        res.status(200).json({ message: 'Usuario actualizado exitosamente' });
    } catch (error) {
        console.error(error);
        res.status(404).json({
            message: 'Usuario no encontrado'
        });
    }
};

/**
 * @desc    Desactivar un usuario (Borrado lógico / Cambio de estado)
 * @route   PATCH /api/usuarios/:idUsuario
 * @param   {string/int} req.params.idUsuario - ID del usuario enviado en la URL
 * @returns {Object} JSON confirmando la desactivación exitosa (200) o error (404)
 */
const desactivarUsuario = async (req, res) => {
    try {
        // Solicita el cambio de estado del usuario a inactivo/falso
        const resultado = await usuarioService.desactivarUsuario(req.params.idUsuario);
        res.status(200).json({ message: 'Usuario desactivado exitosamente' });
    } catch (error) {
        console.error(error);
        res.status(404).json({
            message: 'Usuario no encontrado'
        });
    }
};

/**
 * @desc    Inicio de sesión y autenticación de credenciales
 * @route   POST /api/usuarios/login
 * @param   {Object} req.body - Debe contener las propiedades 'username' y 'contraseña'
 * @returns {Object} JSON con mensaje de éxito, Token JWT y datos públicos del usuario (200) o error (401)
 */
const iniciarSesion = async (req, res) => {
    try {
        const { username, contraseña } = req.body; // Desestructura las credenciales recibidas
        
        // Ejecuta la autenticación en el servicio y recibe el Token junto con la data del usuario
        const resultado = await usuarioService.iniciarSesion(username, contraseña);
        res.status(200).json({ message: 'Inicio de sesión exitoso', usuario: resultado });
    } catch (error) {
        console.error(error);
        res.status(401).json({
            message: error.message // Retorna el mensaje exacto generado por el servicio (ej. Contraseña incorrecta)
        });
    }
};

// Exportación de todas las funciones controladoras para ser utilizadas en el archivo de rutas
module.exports = {
    registrarUsuario,
    listarUsuario,
    buscarUsuarioporId,
    modificarUsuario,
    desactivarUsuario,
    iniciarSesion
};
