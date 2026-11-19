
const db = require('../config/database');


const crearVacuna = async (vacuna) => {
    const sql = `
        INSERT INTO vacunas
        (nombre, descripcion, id_mascota)
        VALUES (?, ?, ?)
    `;

    const [resultado] = await db.query(sql, [
        vacuna.nombre,
        vacuna.descripcion,
        vacuna.idMascota
    ]);

    return resultado;
};


const obtenerVacunas = async () => {
    const sql = `
        SELECT v.*, m.nombre AS nombre_mascota,
               m.especie, u.nombre AS nombre_cliente,
               u.apellido AS apellido_cliente
        FROM vacunas v
        INNER JOIN mascota m ON v.id_mascota = m.id_mascota
        INNER JOIN cliente c ON m.id_cliente = c.id_cliente
        INNER JOIN usuario u ON c.id_usuario = u.id_usuario
    `;

    const [resultado] = await db.query(sql);
    return resultado;
};

const obtenerVacunaPorId = async (idVacuna) => {
    const sql = `
        SELECT v.*, m.nombre AS nombre_mascota,
               m.especie, u.nombre AS nombre_cliente,
               u.apellido AS apellido_cliente
        FROM vacunas v
        INNER JOIN mascota m ON v.id_mascota = m.id_mascota
        INNER JOIN cliente c ON m.id_cliente = c.id_cliente
        INNER JOIN usuario u ON c.id_usuario = u.id_usuario
        WHERE v.id_vacunas = ?
    `;

    const [resultado] = await db.query(sql, [idVacuna]);
    return resultado[0];
};

const obtenerMascotaPorId = async (idMascota) => {
    const sql = `
        SELECT * FROM mascota
        WHERE id_mascota = ?
    `;

    const [resultado] = await db.query(sql, [idMascota]);
    return resultado[0];
};

const verificarVacunaMascota = async (idVacuna, idUsuario) => {
    const sql = `
        SELECT v.*
        FROM vacunas v
        INNER JOIN mascota m ON v.id_mascota = m.id_mascota
        INNER JOIN cliente c ON m.id_cliente = c.id_cliente
        WHERE v.id_vacunas = ?
        AND c.id_usuario = ?
    `;

    const [resultado] = await db.query(sql, [idVacuna, idUsuario]);
    return resultado[0];
};

const obtenerVacunasDeCliente = async (idUsuario) => {
    const sql = `
        SELECT v.*, m.nombre AS nombre_mascota,
               m.especie
        FROM vacunas v
        INNER JOIN mascota m ON v.id_mascota = m.id_mascota
        INNER JOIN cliente c ON m.id_cliente = c.id_cliente
        WHERE c.id_usuario = ?
    `;

    const [resultado] = await db.query(sql, [idUsuario]);
    return resultado;
};


const actualizarVacuna = async (idVacuna, vacuna) => {
    const sql = `
        UPDATE vacunas
        SET nombre = ?,
            descripcion = ?,
            id_mascota = ?
        WHERE id_vacunas = ?
    `;

    const [resultado] = await db.query(sql, [
        vacuna.nombre,
        vacuna.descripcion,
        vacuna.idMascota,
        idVacuna
    ]);

    return resultado;
};


const eliminarVacuna = async (idVacuna) => {
    const sql = `
        DELETE FROM vacunas
        WHERE id_vacunas = ?
    `;

    const [resultado] = await db.query(sql, [idVacuna]);
    return resultado;
};

module.exports = {
    crearVacuna,
    obtenerVacunas,
    obtenerVacunaPorId,
    obtenerMascotaPorId,
    verificarVacunaMascota,
    obtenerVacunasDeCliente,
    actualizarVacuna,
    eliminarVacuna
};
