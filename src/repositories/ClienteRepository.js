const db = require('../config/database');

const crearCliente = async (idUsuario, direccion) => {
    const sql = `
        INSERT INTO cliente (id_usuario, direccion)
        VALUES (?, ?)
    `;

    const [resultado] = await db.execute(sql, [
        idUsuario,
        direccion
    ]);

    return resultado;
};

const obtenerClientes = async () => {
    const sql = `
        SELECT
            c.id_cliente,
            c.id_usuario,
            c.direccion,
            u.nombre,
            u.apellido,
            u.correo,
            u.telefono
        FROM cliente c
        INNER JOIN usuario u
            ON c.id_usuario = u.id_usuario
    `;

    const [cliente] = await db.execute(sql);

    return cliente;
};

const obtenerClientePorId = async (idCliente) => {
    const sql = `
        SELECT
            c.id_cliente,
            c.id_usuario,
            c.direccion,
            u.nombre,
            u.apellido,
            u.correo,
            u.telefono
        FROM cliente c
        INNER JOIN usuario u
            ON c.id_usuario = u.id_usuario
        WHERE c.id_cliente = ?
    `;

    const [cliente] = await db.execute(sql, [idCliente]);

    return cliente[0];
};

const obtenerClientePorUsuario = async (idUsuario) => {
    const sql = `
        SELECT *
        FROM cliente
        WHERE id_usuario = ?
    `;

    const [cliente] = await db.execute(sql, [idUsuario]);

    return cliente[0];
};

const obtenerUsuario = async (idUsuario) => {
    const sql = `
        SELECT id_usuario, rol
        FROM usuario
        WHERE id_usuario = ?
    `;

    const [usuario] = await db.execute(sql, [idUsuario]);

    return usuario[0];
};

const actualizarCliente = async (idCliente, direccion) => {
    const sql = `
        UPDATE cliente
        SET direccion = ?
        WHERE id_cliente = ?
    `;

    const [resultado] = await db.execute(sql, [
        direccion,
        idCliente
    ]);

    return resultado;
};

module.exports = {
    crearCliente,
    obtenerClientes,
    obtenerClientePorId,
    obtenerClientePorUsuario,
    obtenerUsuario,
    actualizarCliente
};