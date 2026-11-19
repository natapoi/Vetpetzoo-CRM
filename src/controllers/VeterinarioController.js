
const veterinarioService = require('../services/VeterinarioService');

const registrarVeterinario = async (req, res) => {
    try {
        const id = await veterinarioService.registrarVeterinario(req.body);

        res.status(201).json({
            mensaje: 'Veterinario registrado correctamente',
            id_veterinario: id
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const listarVeterinarios = async (req, res) => {
    try {
        const veterinarios = await veterinarioService.listarVeterinarios();
        res.json(veterinarios);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const buscarVeterinario = async (req, res) => {
    try {
        const veterinario = await veterinarioService.buscarVeterinario(
            req.params.id
        );

        res.json(veterinario);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const consultarMiPerfil = async (req, res) => {
    try {
        const veterinario = await veterinarioService.consultarMiPerfil(
            req.usuario.idUsuario
        );

        res.json(veterinario);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const modificarVeterinario = async (req, res) => {
    try {
        await veterinarioService.modificarVeterinario(
            req.params.id,
            req.body
        );

        res.json({
            mensaje: 'Información del veterinario actualizada correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const eliminarVeterinario = async (req, res) => {
    try {
        await veterinarioService.eliminarVeterinario(req.params.id);

        res.json({
            mensaje: 'Veterinario eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

module.exports = {
    registrarVeterinario,
    listarVeterinarios,
    buscarVeterinario,
    consultarMiPerfil,
    modificarVeterinario,
    eliminarVeterinario
};
