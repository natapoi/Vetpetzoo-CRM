const db = require('../config/database');


const crearUsuario = async (usuario) => {

    const sql = 'INSERT INTO usuario (nombre, correo, contraseña, rol, apellido, tipo_documento, numero_documento, telefono, username) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';

    const [resultado] = await db.execute(sql, [
        usuario.nombre,
        usuario.correo,
        usuario.contraseña,
        usuario.rol,
        usuario.apellido,
        usuario.tipo_documento,
        usuario.numero_documento,
        usuario.telefono,
        usuario.username
    ]);

    return resultado;
};

const obtenerUsuario = async () => {
    const [usuarios] = await db.execute('SELECT * FROM usuario');
    return usuarios;
};

const obtenerUsuarioporId = async (idUsuario) => {
    const [usuario] = await db.execute('SELECT * FROM usuario WHERE id_usuario = ?', [idUsuario]);
    return usuario.length > 0 ? usuario[0] : null;
};

const obtenerUsuarioporUsername = async (username) => {
    const [usuario] = await db.execute('SELECT * FROM usuario WHERE username = ?', [username]);
    return usuario.length > 0 ? usuario[0] : null;
}

const actualizarUsuario = async (idUsuario, usuario) => {
    const sql = 'UPDATE usuario SET nombre = ?, correo = ?, contraseña = ?, rol = ?, apellido = ?, tipo_documento = ?, numero_documento = ?, telefono = ? WHERE id_usuario = ?';
    const [resultado] = await db.execute(sql, [
        usuario.nombre,
        usuario.correo,
        usuario.contraseña,
        usuario.rol,
        usuario.apellido,
        usuario.tipo_documento,
        usuario.numero_documento,
        usuario.telefono,
        idUsuario
    ]);
    return resultado;
};
const desactivarUsuario = async (idUsuario) => {
    const sql = 'UPDATE usuario SET estado = FALSE WHERE id_usuario = ?';
    const [resultado] = await db.execute(sql, [idUsuario]);
    return resultado;
}


module.exports = {
    crearUsuario,
    obtenerUsuarioporId,
    obtenerUsuarioporUsername,
    obtenerUsuario,
    actualizarUsuario,
    desactivarUsuario
};  
