
const vacunaMascotaService = require('../services/VacunaMascotaService');

const crearAplicacion = async (req, res) => {
    try {
        const resultado = await vacunaMascotaService.crearAplicacion(req.body);

        res.status(201).json({
            mensaje: 'Aplicación de vacuna registrada correctamente',
            id_vacunas_mascotas: resultado.insertId
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const listarAplicaciones = async (req, res) => {
    try {
        const resultado = await vacunaMascotaService.listarAplicaciones();
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const buscarAplicacion = async (req, res) => {
    try {
        const resultado = await vacunaMascotaService.buscarAplicacion(
            req.params.id
        );

        res.status(200).json(resultado);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const listarAplicacionesDeCliente = async (req, res) => {
    try {
        const resultado =
            await vacunaMascotaService.listarAplicacionesDeCliente(
                req.usuario.idUsuario
            );

        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const buscarAplicacionDeCliente = async (req, res) => {
    try {
        const resultado =
            await vacunaMascotaService.buscarAplicacionDeCliente(
                req.params.id,
                req.usuario.idUsuario
            );

        res.status(200).json(resultado);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const actualizarAplicacion = async (req, res) => {
    try {
        await vacunaMascotaService.actualizarAplicacion(
            req.params.id,
            req.body
        );

        res.status(200).json({
            mensaje: 'Aplicación de vacuna actualizada correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const eliminarAplicacion = async (req, res) => {
    try {
        await vacunaMascotaService.eliminarAplicacion(req.params.id);

        res.status(200).json({
            mensaje: 'Aplicación de vacuna eliminada correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

module.exports = {
    crearAplicacion,
    listarAplicaciones,
    buscarAplicacion,
    listarAplicacionesDeCliente,
    buscarAplicacionDeCliente,
    actualizarAplicacion,
    eliminarAplicacion
};
