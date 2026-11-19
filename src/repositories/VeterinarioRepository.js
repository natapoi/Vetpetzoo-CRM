
const db = require('../config/database');

const crearVeterinario = async (veterinario) => {
    const [resultado] = await db.query(
        `INSERT INTO veterinario
        (id_usuario, tarjeta_profesional, especialidad)
        VALUES (?, ?, ?)`,
        [
            veterinario.id_usuario,
            veterinario.tarjetaProfesional,
            veterinario.especialidad || null
        ]
    );

    return resultado.insertId;
};

const obtenerVeterinarios = async () => {
    const [filas] = await db.query(`
        SELECT
            v.id_veterinario,
            v.id_usuario,
            v.tarjeta_profesional,
            v.especialidad,
            u.nombre,
            u.apellido,
            u.tipo_documento,
            u.numero_documento,
            u.correo,
            u.telefono,
            u.username
        FROM veterinario v
        INNER JOIN usuario u
            ON v.id_usuario = u.id_usuario
    `);

    return filas;
};

const obtenerVeterinarioPorId = async (id_veterinario) => {
    const [filas] = await db.query(
        `SELECT
            v.id_veterinario,
            v.id_usuario,
            v.tarjeta_profesional,
            v.especialidad,
            u.nombre,
            u.apellido,
            u.correo,
            u.telefono,
            u.username
         FROM veterinario v
         INNER JOIN usuario u
            ON v.id_usuario = u.id_usuario
         WHERE v.id_veterinario = ?`,
        [id_veterinario]
    );

    return filas[0];
};

const obtenerUsuarioPorId = async (id_usuario) => {
    const [filas] = await db.query(
        'SELECT * FROM usuario WHERE id_usuario = ?',
        [id_usuario]
    );

    return filas[0];
};

const obtenerVeterinarioPorUsuario = async (id_usuario) => {
    const [filas] = await db.query(
        `SELECT
            v.id_veterinario,
            v.id_usuario,
            v.tarjeta_profesional,
            v.especialidad,
            u.nombre,
            u.apellido,
            u.correo,
            u.telefono,
            u.username
         FROM veterinario v
         INNER JOIN usuario u
            ON v.id_usuario = u.id_usuario
         WHERE v.id_usuario = ?`,
        [id_usuario]
    );

    return filas[0];
};

const actualizarVeterinario = async (id_veterinario, veterinario) => {
    const [resultado] = await db.query(
        `UPDATE veterinario
         SET tarjeta_profesional = ?, especialidad = ?
         WHERE id_veterinario = ?`,
        [
            veterinario.tarjetaProfesional,
            veterinario.especialidad || null,
            id_veterinario
        ]
    );

    return resultado.affectedRows;
};

const eliminarVeterinario = async (id_veterinario) => {
    const [resultado] = await db.query(
        'DELETE FROM veterinario WHERE id_veterinario = ?',
        [id_veterinario]
    );

    return resultado.affectedRows;
};

module.exports = {
    crearVeterinario,
    obtenerVeterinarios,
    obtenerVeterinarioPorId,
    obtenerUsuarioPorId,
    obtenerVeterinarioPorUsuario,
    actualizarVeterinario,
    eliminarVeterinario
};
