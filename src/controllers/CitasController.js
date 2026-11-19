
const citaService = require('../services/CitasService');

const registrarCita = async (req, res) => {
    try {
        const id = await citaService.registrarCita(
            req.body,
            req.usuario.idUsuario
        );

        res.status(201).json({
            mensaje: 'Cita registrada correctamente',
            id_citas: id
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const listarCitas = async (req, res) => {
    try {
        const citas = await citaService.listarCitas();
        res.json(citas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const buscarCita = async (req, res) => {
    try {
        const cita = await citaService.buscarCita(req.params.id);
        res.json(cita);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const listarMisCitas = async (req, res) => {
    try {
        const citas = await citaService.listarMisCitas(
            req.usuario.idUsuario
        );

        res.json(citas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const listarCitasVeterinario = async (req, res) => {
    try {
        const citas = await citaService.listarCitasVeterinario(
            req.usuario.idUsuario
        );

        res.json(citas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const modificarCita = async (req, res) => {
    try {
        await citaService.modificarCita(req.params.id, req.body);

        res.json({
            mensaje: 'Cita actualizada correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const cambiarEstadoCita = async (req, res) => {
    try {
        await citaService.cambiarEstadoCita(
            req.params.id,
            req.body.estado
        );

        res.json({
            mensaje: 'Estado de la cita actualizado correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const cancelarMiCita = async (req, res) => {
    try {
        await citaService.cancelarMiCita(
            req.params.id,
            req.usuario.idUsuario
        );

        res.json({
            mensaje: 'Cita cancelada correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

module.exports = {
    registrarCita,
    listarCitas,
    buscarCita,
    listarMisCitas,
    listarCitasVeterinario,
    modificarCita,
    cambiarEstadoCita,
    cancelarMiCita
};
