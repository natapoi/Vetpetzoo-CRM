
const db = require('../config/database');

const crearCita = async (cita) => {
    const [resultado] = await db.query(
        `INSERT INTO citas
        (fecha, hora, motivo, estado, id_usuario, id_veterinario, id_mascota)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            cita.fecha,
            cita.hora,
            cita.motivo,
            cita.estado || 'PENDIENTE',
            cita.idUsuario,
            cita.idVeterinario,
            cita.idMascota
        ]
    );

    return resultado.insertId;
};

const obtenerCitas = async () => {
    const [filas] = await db.query(`
        SELECT
            c.id_citas,
            c.fecha,
            c.hora,
            c.motivo,
            c.estado,
            c.id_usuario,
            c.id_veterinario,
            c.id_mascota,
            u.nombre AS nombre_cliente,
            u.apellido AS apellido_cliente,
            m.nombre AS nombre_mascota,
            v.especialidad,
            uv.nombre AS nombre_veterinario,
            uv.apellido AS apellido_veterinario
        FROM citas c
        INNER JOIN usuario u
            ON c.id_usuario = u.id_usuario
        INNER JOIN mascota m
            ON c.id_mascota = m.id_mascota
        INNER JOIN veterinario v
            ON c.id_veterinario = v.id_veterinario
        INNER JOIN usuario uv
            ON v.id_usuario = uv.id_usuario
        ORDER BY c.fecha, c.hora
    `);

    return filas;
};

const obtenerCitaPorId = async (idCita) => {
    const [filas] = await db.query(
        `SELECT
            c.*,
            u.nombre AS nombre_cliente,
            u.apellido AS apellido_cliente,
            m.nombre AS nombre_mascota,
            v.especialidad,
            uv.nombre AS nombre_veterinario,
            uv.apellido AS apellido_veterinario
         FROM citas c
         INNER JOIN usuario u
            ON c.id_usuario = u.id_usuario
         INNER JOIN mascota m
            ON c.id_mascota = m.id_mascota
         INNER JOIN veterinario v
            ON c.id_veterinario = v.id_veterinario
         INNER JOIN usuario uv
            ON v.id_usuario = uv.id_usuario
         WHERE c.id_citas = ?`,
        [idCita]
    );

    return filas[0];
};

const obtenerUsuarioPorId = async (idUsuario) => {
    const [filas] = await db.query(
        'SELECT * FROM usuario WHERE id_usuario = ?',
        [idUsuario]
    );

    return filas[0];
};

const obtenerVeterinarioPorId = async (idVeterinario) => {
    const [filas] = await db.query(
        'SELECT * FROM veterinario WHERE id_veterinario = ?',
        [idVeterinario]
    );

    return filas[0];
};

const obtenerMascotaPorId = async (idMascota) => {
    const [filas] = await db.query(
        'SELECT * FROM mascota WHERE id_mascota = ?',
        [idMascota]
    );

    return filas[0];
};

const verificarMascotaCliente = async (idMascota, idUsuario) => {
    const [filas] = await db.query(
        `SELECT m.*
         FROM mascota m
         INNER JOIN cliente c
            ON m.id_cliente = c.id_cliente
         WHERE m.id_mascota = ?
         AND c.id_usuario = ?`,
        [idMascota, idUsuario]
    );

    return filas[0];
};

const obtenerCitasDeCliente = async (idUsuario) => {
    const [filas] = await db.query(
        `SELECT c.*, m.nombre AS nombre_mascota,
                v.especialidad,
                uv.nombre AS nombre_veterinario,
                uv.apellido AS apellido_veterinario
         FROM citas c
         INNER JOIN mascota m ON c.id_mascota = m.id_mascota
         INNER JOIN veterinario v ON c.id_veterinario = v.id_veterinario
         INNER JOIN usuario uv ON v.id_usuario = uv.id_usuario
         WHERE c.id_usuario = ?
         ORDER BY c.fecha, c.hora`,
        [idUsuario]
    );

    return filas;
};

const obtenerCitasDeVeterinario = async (idUsuario) => {
    const [filas] = await db.query(
        `SELECT c.*,
                m.nombre AS nombre_mascota,
                m.especie,
                m.raza,
                m.edad,
                m.peso,
                u.nombre AS nombre_cliente,
                u.apellido AS apellido_cliente
         FROM citas c
         INNER JOIN mascota m ON c.id_mascota = m.id_mascota
         INNER JOIN usuario u ON c.id_usuario = u.id_usuario
         INNER JOIN veterinario v ON c.id_veterinario = v.id_veterinario
         WHERE v.id_usuario = ?
         ORDER BY c.fecha, c.hora`,
        [idUsuario]
    );

    return filas;
};


const actualizarCita = async (idCita, cita) => {
    const [resultado] = await db.query(
        `UPDATE citas
         SET fecha = ?, hora = ?, motivo = ?,
             id_veterinario = ?, id_mascota = ?
         WHERE id_citas = ?`,
        [
            cita.fecha,
            cita.hora,
            cita.motivo,
            cita.idVeterinario,
            cita.idMascota,
            idCita
        ]
    );

    return resultado.affectedRows;
};

const actualizarEstadoCita = async (idCita, estado) => {
    const [resultado] = await db.query(
        'UPDATE citas SET estado = ? WHERE id_citas = ?',
        [estado, idCita]
    );

    return resultado.affectedRows;
};

module.exports = {
    crearCita,
    obtenerCitas,
    obtenerCitaPorId,
    obtenerUsuarioPorId,
    obtenerVeterinarioPorId,
    obtenerMascotaPorId,
    verificarMascotaCliente,
    obtenerCitasDeCliente,
    obtenerCitasDeVeterinario,
    actualizarCita,
    actualizarEstadoCita
};
