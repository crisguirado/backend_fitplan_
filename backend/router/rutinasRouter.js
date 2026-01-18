const express = require('express')
const router = express.Router()
const {middleware404, middleware500} = require('../middlewares/error.middleware')
const {
    obtenerRutinas,
    obtenerRutinaPorId,
    crearRutina,
    actualizarRutina,
    eliminarRutina
} = require('../controllers/rutinasController')


/* RUTAS */
/* GET /api/rutinas - obtiene todas las rutinas */
router.get('/', obtenerRutinas)

/* GET /api/rutinas/:id - obtiene una rutina por ID */
router.get('/:id', obtenerRutinaPorId)

/* POST /api/rutinas - Crear una nueva rutina */
router.post('/', crearRutina)

/* PUT /api/rutinas/:id - Actualizar rutina completa */
router.put('/:id', actualizarRutina)

/* DELETE /api/rutinas/:id - Eliminar la rutina */
router.delete('/:id', eliminarRutina)

/* Middlewares de error específicos para el router (AL FINAL) */
router.use(middleware404)
router.use(middleware500)

module.exports = router