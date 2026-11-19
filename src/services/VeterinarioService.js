
const veterinarioRepository = require('../repositories/VeterinarioRepository');

const validarDatos = (datos) => {
    if (!datos.tarjetaProfesional ||
        !datos.tarjetaProfesional.trim()) {
        throw new Error('La tarjeta profesional es obligatoria');
    }

    if (datos.tarjetaProfesional.length > 50) {
        throw new Error('La tarjeta profesional no puede superar los 50 caracteres');
    }

    if (datos.especialidad && datos.especialidad.length > 100) {
        throw new Error('La especialidad no puede superar los 100 caracteres');
    }
};

const registrarVeterinario = async (datos) => {
    validarDatos(datos);

    if (!datos.id_usuario) {
        throw new Error('Debe seleccionar un usuario');
    }

    const usuario = await veterinarioRepository.obtenerUsuarioPorId(
        datos.id_usuario
    );

    if (!usuario) {
        throw new Error('El usuario no existe');
    }

    if (usuario.rol !== 'VETERINARIO') {
        throw new Error('El usuario seleccionado no tiene el rol VETERINARIO');
    }

    const existente = await veterinarioRepository.obtenerVeterinarioPorUsuario(
        datos.id_usuario
    );

    if (existente) {
        throw new Error('Este usuario ya tiene un registro de veterinario');
    }

    return await veterinarioRepository.crearVeterinario(datos);
};

const listarVeterinarios = async () => {
    return await veterinarioRepository.obtenerVeterinarios();
};

const buscarVeterinario = async (id_veterinario) => {
    const veterinario = await veterinarioRepository.obtenerVeterinarioPorId(
        id_veterinario
    );

    if (!veterinario) {
        throw new Error('Veterinario no encontrado');
    }

    return veterinario;
};

const consultarMiPerfil = async (id_usuario) => {
    const veterinario =
        await veterinarioRepository.obtenerVeterinarioPorUsuario(id_usuario);

    if (!veterinario) {
        throw new Error('No se encontró un perfil profesional asociado a este usuario');
    }

    return veterinario;
};

const modificarVeterinario = async (id_veterinario, datos) => {
    validarDatos(datos);

    await buscarVeterinario(id_veterinario);

    return await veterinarioRepository.actualizarVeterinario(
        id_veterinario,
        datos
    );
};

const eliminarVeterinario = async (id_veterinario) => {
    await buscarVeterinario(id_veterinario);

    return await veterinarioRepository.eliminarVeterinario(id_veterinario);
};

module.exports = {
    registrarVeterinario,
    listarVeterinarios,
    buscarVeterinario,
    consultarMiPerfil,
    modificarVeterinario,
    eliminarVeterinario
};
