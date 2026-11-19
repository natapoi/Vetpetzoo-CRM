
const historialService =
    require('../services/HistorialClinicoService');

const registrarHistorial = async (req, res) => {
    try {
        const id = await historialService.registrarHistorial(
            req.body,
            req.usuario.idUsuario
        );

        res.status(201).json({
            mensaje: 'Historial clínico registrado correctamente',
            id_historial_clinico: id
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const listarHistoriales = async (req, res) => {
    try {
        const historiales = await historialService.listarHistoriales();
        res.json(historiales);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const buscarHistorial = async (req, res) => {
    try {
        const historial = await historialService.buscarHistorial(
            req.params.id
        );

        res.json(historial);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const listarMisHistoriales = async (req, res) => {
    try {
        const historiales = await historialService.listarMisHistoriales(
            req.usuario.idUsuario
        );

        res.json(historiales);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const listarHistorialesDeMascota = async (req, res) => {
    try {
        const historiales =
            await historialService.listarHistorialesDeMascota(
                req.params.idMascota
            );

        res.json(historiales);
    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

const modificarHistorial = async (req, res) => {
    try {
        await historialService.modificarHistorial(
            req.params.id,
            req.body,
            req.usuario.idUsuario
        );

        res.json({
            mensaje: 'Historial clínico actualizado correctamente'
        });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

module.exports = {
    registrarHistorial,
    listarHistoriales,
    buscarHistorial,
    listarMisHistoriales,
    listarHistorialesDeMascota,
    modificarHistorial
};
