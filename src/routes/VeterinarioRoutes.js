
const express = require('express');
const router = express.Router();

const veterinarioController = require('../controllers/VeterinarioController');

const verificarToken = require('../middlewares/authMiddleware');
const verificarRol = require('../middlewares/roleMiddleware');

// Rutas para el administrador
router.post(
    '/veterinarios',
    verificarToken,
    verificarRol('ADMIN'),
    veterinarioController.registrarVeterinario
);

router.get(
    '/veterinarios',
    verificarToken,
    verificarRol('ADMIN'),
    veterinarioController.listarVeterinarios
);

router.get(
    '/veterinarios/:id',
    verificarToken,
    verificarRol('ADMIN'),
    veterinarioController.buscarVeterinario
);

router.put(
    '/veterinarios/:id',
    verificarToken,
    verificarRol('ADMIN'),
    veterinarioController.modificarVeterinario
);

router.delete(
    '/veterinarios/:id',
    verificarToken,
    verificarRol('ADMIN'),
    veterinarioController.eliminarVeterinario
);

// Ruta para que el veterinario consulte su propio perfil
router.get(
    '/mi-perfil-veterinario',
    verificarToken,
    verificarRol('VETERINARIO'),
    veterinarioController.consultarMiPerfil
);

module.exports = router;
