
const db = require('../config/database');

const crearHistorial = async (historial) => {
    const [resultado] = await db.query(
        `INSERT INTO historialclinico
        (fecha, diagnostico, tratamiento, observaciones,
         id_usuario, id_veterinario, id_mascota)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            historial.fecha,
            historial.diagnostico,
            historial.tratamiento,
            historial.observaciones || null,
            historial.idUsuario,
            historial.idVeterinario,
            historial.idMascota
        ]
    );

    return resultado.insertId;
};

const obtenerHistoriales = async () => {
    const [filas] = await db.query(`
        SELECT
            h.*,
            m.nombre AS nombre_mascota,
            u.nombre AS nombre_cliente,
            u.apellido AS apellido_cliente,
            uv.nombre AS nombre_veterinario,
            uv.apellido AS apellido_veterinario
        FROM historialclinico h
        INNER JOIN mascota m
            ON h.id_mascota = m.id_mascota
        INNER JOIN usuario u
            ON h.id_usuario = u.id_usuario
        INNER JOIN veterinario v
            ON h.id_veterinario = v.id_veterinario
        INNER JOIN usuario uv
            ON v.id_usuario = uv.id_usuario
        ORDER BY h.fecha DESC
    `);

    return filas;
};

const obtenerHistorialPorId = async (idHistorial) => {
    const [filas] = await db.query(
        `SELECT
            h.*,
            m.nombre AS nombre_mascota,
            u.nombre AS nombre_cliente,
            u.apellido AS apellido_cliente,
            uv.nombre AS nombre_veterinario,
            uv.apellido AS apellido_veterinario
         FROM historialclinico h
         INNER JOIN mascota m
            ON h.id_mascota = m.id_mascota
         INNER JOIN usuario u
            ON h.id_usuario = u.id_usuario
         INNER JOIN veterinario v
            ON h.id_veterinario = v.id_veterinario
         INNER JOIN usuario uv
            ON v.id_usuario = uv.id_usuario
         WHERE h.id_historial_clinico = ?`,
        [idHistorial]
    );

    return filas[0];
};

const obtenerVeterinarioPorUsuario = async (idUsuario) => {
    const [filas] = await db.query(
        `SELECT * FROM veterinario WHERE id_usuario = ?`,
        [idUsuario]
    );

    return filas[0];
};

const obtenerMascotaConCliente = async (idMascota) => {
    const [filas] = await db.query(
        `SELECT
            m.id_mascota,
            c.id_usuario
         FROM mascota m
         INNER JOIN cliente c
            ON m.id_cliente = c.id_cliente
         WHERE m.id_mascota = ?`,
        [idMascota]
    );

    return filas[0];
};

const obtenerHistorialesDeCliente = async (idUsuario) => {
    const [filas] = await db.query(
        `SELECT
            h.*,
            m.nombre AS nombre_mascota,
            uv.nombre AS nombre_veterinario,
            uv.apellido AS apellido_veterinario
         FROM historialclinico h
         INNER JOIN mascota m
            ON h.id_mascota = m.id_mascota
         INNER JOIN veterinario v
            ON h.id_veterinario = v.id_veterinario
         INNER JOIN usuario uv
            ON v.id_usuario = uv.id_usuario
         WHERE h.id_usuario = ?
         ORDER BY h.fecha DESC`,
        [idUsuario]
    );

    return filas;
};

const obtenerHistorialesDeMascota = async (idMascota) => {
    const [filas] = await db.query(
        `SELECT
            h.*,
            m.nombre AS nombre_mascota,
            uv.nombre AS nombre_veterinario,
            uv.apellido AS apellido_veterinario
         FROM historialclinico h
         INNER JOIN mascota m
            ON h.id_mascota = m.id_mascota
         INNER JOIN veterinario v
            ON h.id_veterinario = v.id_veterinario
         INNER JOIN usuario uv
            ON v.id_usuario = uv.id_usuario
         WHERE h.id_mascota = ?
         ORDER BY h.fecha DESC`,
        [idMascota]
    );

    return filas;
};

const actualizarHistorial = async (idHistorial, historial) => {
    const [resultado] = await db.query(
        `UPDATE historialclinico
         SET fecha = ?, diagnostico = ?, tratamiento = ?,
             observaciones = ?
         WHERE id_historial_clinico = ?`,
        [
            historial.fecha,
            historial.diagnostico,
            historial.tratamiento,
            historial.observaciones || null,
            idHistorial
        ]
    );

    return resultado.affectedRows;
};

module.exports = {
    crearHistorial,
    obtenerHistoriales,
    obtenerHistorialPorId,
    obtenerVeterinarioPorUsuario,
    obtenerMascotaConCliente,
    obtenerHistorialesDeCliente,
    obtenerHistorialesDeMascota,
    actualizarHistorial
};
