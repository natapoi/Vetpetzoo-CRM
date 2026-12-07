const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UsuarioRepository = require('../repositories/UsuarioRepository');

const registrarUsuario = async (datosusuario) => {

    if (!datosusuario.nombre ||
        !datosusuario.correo ||
        !datosusuario.contraseña ||
        !datosusuario.rol ||
        !datosusuario.apellido ||
        !datosusuario.tipo_documento ||
        !datosusuario.numero_documento ||
        !datosusuario.telefono ||
        !datosusuario.username) {
        throw new Error('Todos los campos son requeridos');
    }

    const usuarioExistente = await UsuarioRepository.obtenerUsuarioporUsername(datosusuario.username);
    if (usuarioExistente) {
        throw new Error('El nombre de usuario ya está en uso');
    }


    const passwordEncriptada = await bcrypt.hash(datosusuario.contraseña, 10);

    const nuevoUsuario = {
        ...datosusuario, contraseña: passwordEncriptada
    };
    return await UsuarioRepository.crearUsuario(nuevoUsuario);
};
    const obtenerUsuario = async () => {
        return await UsuarioRepository.obtenerUsuario();
    }

    const listarUsuario = async () => {
        return await UsuarioRepository.obtenerUsuario();
    };

    const buscarUsuarioporId = async (idUsuario) => {
        const usuario = await UsuarioRepository.obtenerUsuarioporId(idUsuario);

        if (!usuario) {
            throw new Error('Usuario no encontrado');
        }
        return usuario;
    };

   const modificarUsuario = async (idUsuario, usuario) => {
    const usuarioExistente = await UsuarioRepository.obtenerUsuarioporId(idUsuario);

    if (!usuarioExistente) {
        throw new Error('Usuario no encontrado');
    }

    let contraseñaFinal = usuarioExistente.contraseña;

    // Si se envía una contraseña nueva, se cifra.
    if (usuario.contraseña && usuario.contraseña.trim() !== '') {
        contraseñaFinal = await bcrypt.hash(usuario.contraseña, 10);
    }

    const usuarioActualizado = {
        ...usuario,
        contraseña: contraseñaFinal
    };

    return await UsuarioRepository.actualizarUsuario(
        idUsuario,
        usuarioActualizado
    );
};

    const desactivarUsuario = async (idUsuario) => {
        const usuarioExistente = await UsuarioRepository.obtenerUsuarioporId(idUsuario);

        if (!usuarioExistente) {
            throw new Error('Usuario no encontrado');
        }
        return await UsuarioRepository.desactivarUsuario(idUsuario);
    };

    const iniciarSesion = async (username, contraseña) => {
        const usuario = await UsuarioRepository.obtenerUsuarioporUsername(username);
        if (!usuario) {
            throw new Error('Usuario o contraseña incorrectos');
        }
        if (usuario.estado === 0 || usuario.estado === false) {
            throw new Error('Usuario se encuentra desactivado');
        }

        const passwordValida = await bcrypt.compare(contraseña, usuario.contraseña);
        if (!passwordValida) {
            throw new Error('Usuario o contraseña incorrectos');
        }

        const token = jwt.sign({
            idUsuario: usuario.id_usuario,
            rol: usuario.rol
        }, process.env.JWT_SECRET, { expiresIn: '2h'
        });

        return {
            token,
            usuario: {
                idUsuario: usuario.id_usuario,
                nombre: usuario.nombre,
                correo: usuario.correo,
                rol: usuario.rol,
                apellido: usuario.apellido,
                username: usuario.username
            }
        };
    };
 module.exports = {
    obtenerUsuario,
    registrarUsuario,
    listarUsuario,
    buscarUsuarioporId,
    modificarUsuario,
    desactivarUsuario,
    iniciarSesion
};