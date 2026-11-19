
const express = require('express');
const router = express.Router();

const mascotaController = require('../controllers/MascotaController');
const verificarToken = require('../middlewares/authMiddleware');
const verificarRol = require('../middlewares/roleMiddleware');

// Rutas para el administrador
router.post(
    '/mascotas',
    verificarToken,
    verificarRol('ADMIN'),
    mascotaController.registrarMascota
);

router.get(
    '/mascotas',
    verificarToken,
    verificarRol('ADMIN'),
    mascotaController.listarMascotas
);

router.get(
    '/mascotas/:id',
    verificarToken,
    verificarRol('ADMIN'),
    mascotaController.buscarMascota
);

router.put(
    '/mascotas/:id',
    verificarToken,
    verificarRol('ADMIN'),
    mascotaController.modificarMascota
);

router.delete(
    '/mascotas/:id',
    verificarToken,
    verificarRol('ADMIN'),
    mascotaController.eliminarMascota
);

// Rutas para el cliente
router.get(
    '/mis-mascotas',
    verificarToken,
    verificarRol('CLIENTE'),
    mascotaController.listarMisMascotas
);

router.get(
    '/mis-mascotas/:id',
    verificarToken,
    verificarRol('CLIENTE'),
    mascotaController.buscarMiMascota
);

module.exports = router;
