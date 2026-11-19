
const db = require('../config/database');

const crearAplicacion = async (aplicacion) => {
    const sql = `
        INSERT INTO vacunas_mascotas
        (fecha_aplicacion, dosis, observaciones, id_mascota, id_vacunas)
        VALUES (?, ?, ?, ?, ?)
    `;

    const [resultado] = await db.query(sql, [
        aplicacion.fechaAplicacion,
        aplicacion.dosis,
        aplicacion.observaciones,
        aplicacion.idMascota,
        aplicacion.idVacunas
    ]);

    return resultado;
};

const obtenerAplicaciones = async () => {
    const sql = `
        SELECT
            vm.*,
            m.nombre AS nombre_mascota,
            m.especie,
            v.nombre AS nombre_vacuna,
            u.nombre AS nombre_cliente,
            u.apellido AS apellido_cliente
        FROM vacunas_mascotas vm
        INNER JOIN mascota m
            ON vm.id_mascota = m.id_mascota
        INNER JOIN vacunas v
            ON vm.id_vacunas = v.id_vacunas
        INNER JOIN cliente c
            ON m.id_cliente = c.id_cliente
        INNER JOIN usuario u
            ON c.id_usuario = u.id_usuario
        ORDER BY vm.fecha_aplicacion DESC
    `;

    const [resultado] = await db.query(sql);
    return resultado;
};

const obtenerAplicacionPorId = async (idAplicacion) => {
    const sql = `
        SELECT
            vm.*,
            m.nombre AS nombre_mascota,
            m.especie,
            v.nombre AS nombre_vacuna,
            u.nombre AS nombre_cliente,
            u.apellido AS apellido_cliente
        FROM vacunas_mascotas vm
        INNER JOIN mascota m
            ON vm.id_mascota = m.id_mascota
        INNER JOIN vacunas v
            ON vm.id_vacunas = v.id_vacunas
        INNER JOIN cliente c
            ON m.id_cliente = c.id_cliente
        INNER JOIN usuario u
            ON c.id_usuario = u.id_usuario
        WHERE vm.id_vacunas_mascotas = ?
    `;

    const [resultado] = await db.query(sql, [idAplicacion]);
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

const obtenerVacunaPorId = async (idVacunas) => {
    const sql = `
        SELECT * FROM vacunas
        WHERE id_vacunas = ?
    `;

    const [resultado] = await db.query(sql, [idVacunas]);
    return resultado[0];
};

const verificarAplicacionCliente = async (idAplicacion, idUsuario) => {
    const sql = `
        SELECT vm.*
        FROM vacunas_mascotas vm
        INNER JOIN mascota m
            ON vm.id_mascota = m.id_mascota
        INNER JOIN cliente c
            ON m.id_cliente = c.id_cliente
        WHERE vm.id_vacunas_mascotas = ?
        AND c.id_usuario = ?
    `;

    const [resultado] = await db.query(sql, [
        idAplicacion,
        idUsuario
    ]);

    return resultado[0];
};

const obtenerAplicacionesDeCliente = async (idUsuario) => {
    const sql = `
        SELECT
            vm.*,
            m.nombre AS nombre_mascota,
            m.especie,
            v.nombre AS nombre_vacuna
        FROM vacunas_mascotas vm
        INNER JOIN mascota m
            ON vm.id_mascota = m.id_mascota
        INNER JOIN vacunas v
            ON vm.id_vacunas = v.id_vacunas
        INNER JOIN cliente c
            ON m.id_cliente = c.id_cliente
        WHERE c.id_usuario = ?
        ORDER BY vm.fecha_aplicacion DESC
    `;

    const [resultado] = await db.query(sql, [idUsuario]);
    return resultado;
};

const actualizarAplicacion = async (idAplicacion, aplicacion) => {
    const sql = `
        UPDATE vacunas_mascotas
        SET fecha_aplicacion = ?,
            dosis = ?,
            observaciones = ?,
            id_mascota = ?,
            id_vacunas = ?
        WHERE id_vacunas_mascotas = ?
    `;

    const [resultado] = await db.query(sql, [
        aplicacion.fechaAplicacion,
        aplicacion.dosis,
        aplicacion.observaciones,
        aplicacion.idMascota,
        aplicacion.idVacunas,
        idAplicacion
    ]);

    return resultado;
};

const eliminarAplicacion = async (idAplicacion) => {
    const sql = `
        DELETE FROM vacunas_mascotas
        WHERE id_vacunas_mascotas = ?
    `;

    const [resultado] = await db.query(sql, [idAplicacion]);
    return resultado;
};

module.exports = {
    crearAplicacion,
    obtenerAplicaciones,
    obtenerAplicacionPorId,
    obtenerMascotaPorId,
    obtenerVacunaPorId,
    verificarAplicacionCliente,
    obtenerAplicacionesDeCliente,
    actualizarAplicacion,
    eliminarAplicacion
};
