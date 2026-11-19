
const mascotaService = require('../services/MascotaService');

const registrarMascota = async (req, res) => {
    try {
        const id = await mascotaService.registrarMascota(req.body);

        res.status(201).json({
            mensaje: 'Mascota registrada correctamente',
            id_mascota: id
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const listarMascotas = async (req, res) => {
    try {
        const mascotas = await mascotaService.listarMascotas();
        res.json(mascotas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const buscarMascota = async (req, res) => {
    try {
        const mascota = await mascotaService.buscarMascota(req.params.id);
        res.json(mascota);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const listarMisMascotas = async (req, res) => {
    try {
        const mascotas = await mascotaService.listarMisMascotas(
            req.usuario.idUsuario
        );

        res.json(mascotas);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const buscarMiMascota = async (req, res) => {
    try {
        const mascota = await mascotaService.buscarMiMascota(
            req.params.id,
            req.usuario.idUsuario
        );

        res.json(mascota);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const modificarMascota = async (req, res) => {
    try {
        await mascotaService.modificarMascota(req.params.id, req.body);

        res.json({
            mensaje: 'Mascota actualizada correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const eliminarMascota = async (req, res) => {
    try {
        await mascotaService.eliminarMascota(req.params.id);

        res.json({
            mensaje: 'Mascota eliminada correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

module.exports = {
    registrarMascota,
    listarMascotas,
    buscarMascota,
    listarMisMascotas,
    buscarMiMascota,
    modificarMascota,
    eliminarMascota
};
