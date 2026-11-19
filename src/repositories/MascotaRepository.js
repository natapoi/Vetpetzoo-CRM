
const db = require('../config/database');

const crearMascota = async (mascota) => {
    const [resultado] = await db.query(
        `INSERT INTO mascota
        (nombre, especie, raza, edad, peso, id_cliente)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            mascota.nombre,
            mascota.especie,
            mascota.raza || null,
            mascota.edad ?? null,
            mascota.peso ?? null,
            mascota.id_cliente
        ]
    );

    return resultado.insertId;
};

const obtenerMascotas = async () => {
    const [filas] = await db.query(`
        SELECT
            m.*,
            u.nombre AS nombre_cliente,
            u.apellido AS apellido_cliente
        FROM mascota m
        INNER JOIN cliente c ON m.id_cliente = c.id_cliente
        INNER JOIN usuario u ON c.id_usuario = u.id_usuario
    `);

    return filas;
};

const obtenerMascotaPorId = async (id_mascota) => {
    const [filas] = await db.query(
        `SELECT m.*,
                u.nombre AS nombre_cliente,
                u.apellido AS apellido_cliente
         FROM mascota m
         INNER JOIN cliente c ON m.id_cliente = c.id_cliente
         INNER JOIN usuario u ON c.id_usuario = u.id_usuario
         WHERE m.id_mascota = ?`,
        [id_mascota]
    );

    return filas[0];
};

const obtenerClientePorId = async (id_cliente) => {
    const [filas] = await db.query(
        'SELECT * FROM cliente WHERE id_cliente = ?',
        [id_cliente]
    );

    return filas[0];
};

const obtenerClientePorUsuario = async (id_usuario) => {
    const [filas] = await db.query(
        'SELECT * FROM cliente WHERE id_usuario = ?',
        [id_usuario]
    );

    return filas[0];
};

const obtenerMascotasDeCliente = async (id_usuario) => {
    const [filas] = await db.query(
        `SELECT m.*
         FROM mascota m
         INNER JOIN cliente c ON m.id_cliente = c.id_cliente
         WHERE c.id_usuario = ?`,
        [id_usuario]
    );

    return filas;
};

const obtenerMascotaDeCliente = async (id_mascota, id_usuario) => {
    const [filas] = await db.query(
        `SELECT m.*
         FROM mascota m
         INNER JOIN cliente c ON m.id_cliente = c.id_cliente
         WHERE m.id_mascota = ?
         AND c.id_usuario = ?`,
        [id_mascota, id_usuario]
    );

    return filas[0];
};

const actualizarMascota = async (id_mascota, mascota) => {
    const [resultado] = await db.query(
        `UPDATE mascota
         SET nombre = ?, especie = ?, raza = ?, edad = ?, peso = ?
         WHERE id_mascota = ?`,
        [
            mascota.nombre,
            mascota.especie,
            mascota.raza || null,
            mascota.edad ?? null,
            mascota.peso ?? null,
            id_mascota
        ]
    );

    return resultado.affectedRows;
};

const eliminarMascota = async (id_mascota) => {
    const [resultado] = await db.query(
        'DELETE FROM mascota WHERE id_mascota = ?',
        [id_mascota]
    );

    return resultado.affectedRows;
};

module.exports = {
    crearMascota,
    obtenerMascotas,
    obtenerMascotaPorId,
    obtenerClientePorId,
    obtenerClientePorUsuario,
    obtenerMascotasDeCliente,
    obtenerMascotaDeCliente,
    actualizarMascota,
    eliminarMascota
};
