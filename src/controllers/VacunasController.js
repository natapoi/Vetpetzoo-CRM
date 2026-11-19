
const vacunaService = require('../services/VacunasService');

const crearVacuna = async (req, res) => {
    try {
        const resultado = await vacunaService.crearVacuna(req.body);

        res.status(201).json({
            mensaje: 'Vacuna registrada correctamente',
            id_vacunas: resultado.insertId
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const listarVacunas = async (req, res) => {
    try {
        const resultado = await vacunaService.listarVacunas();
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const buscarVacuna = async (req, res) => {
    try {
        const resultado = await vacunaService.buscarVacuna(req.params.id);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const listarVacunasDeCliente = async (req, res) => {
    try {
        const resultado = await vacunaService.listarVacunasDeCliente(
            req.usuario.idUsuario
        );

        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const buscarVacunaDeCliente = async (req, res) => {
    try {
        const resultado = await vacunaService.buscarVacunaDeCliente(
            req.params.id,
            req.usuario.idUsuario
        );

        res.status(200).json(resultado);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const actualizarVacuna = async (req, res) => {
    try {
        await vacunaService.actualizarVacuna(req.params.id, req.body);

        res.status(200).json({
            mensaje: 'Vacuna actualizada correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const eliminarVacuna = async (req, res) => {
    try {
        await vacunaService.eliminarVacuna(req.params.id);

        res.status(200).json({
            mensaje: 'Vacuna eliminada correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

module.exports = {
    crearVacuna,
    listarVacunas,
    buscarVacuna,
    listarVacunasDeCliente,
    buscarVacunaDeCliente,
    actualizarVacuna,
    eliminarVacuna
};
