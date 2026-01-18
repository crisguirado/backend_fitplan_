const { Rutina } = require('../schemas')

/* Función para obtener todas las rutinas de la base de datos / GET api/rutinas */
const obtenerRutinas = async (req, res) => {
    try {
        /* Buscamos todas las rutinas sin ningún filtro */
        const rutinas = await Rutina.find()
        
        /* Enviamos las rutinas al frontend */
        res.status(200).json({
            success: true,
            message: 'Rutinas obtenidas correctamente',
            data: rutinas
        })
    } catch (error) {
        console.error('Error al obtener rutinas:', error)
        res.status(500).json({
            success: false,
            message: 'Error al obtener las rutinas'
        })
    }
}

/* Función para obtener una rutina específica por su ID / GET /api/rutinas/:id */
const obtenerRutinaPorId = async (req, res) => {
    try {
        /* Sacamos el ID que viene en la URL (por ejemplo /api/rutinas/123) */
        const { id } = req.params
        const rutina = await Rutina.findById(id)

        /* Si no existe esa rutina, devolvemos error 404 */
        if (!rutina) {
            return res.status(404).json({
                success: false,
                message: 'Rutina no encontrada'
            })
        }

        /* Si la encontramos, la enviamos al frontend */
        res.status(200).json({
            success: true,
            message: 'Rutina obtenida correctamente',
            data: rutina
        })
    } catch (error) {
        console.error('Error al obtener rutina:', error)
        res.status(500).json({
            success: false,
            message: 'Error al obtener la rutina'
        })
    }
}

/* Función para crear una nueva rutina / POST api/rutinas*/
const crearRutina = async (req, res) => {
    try {
        /* Extraemos todos los campos que vienen del formulario del frontend */
        const { nombre, descripcion, nivel, objetivo, diasPorSemana, duracionMinutos, ejercicios, activa } = req.body

        /* Validar que los campos obligatorios no estén vacíos */
        if (!nombre || !descripcion || !nivel || !objetivo || !diasPorSemana || !duracionMinutos) {
            return res.status(400).json({
                success: false,
                message: 'Todos los campos obligatorios deben estar completos'
            })
        }

        /* Creamos una nueva rutina con los datos que nos enviaron */
        const nuevaRutina = new Rutina({
            nombre,
            descripcion,
            nivel,
            objetivo,
            diasPorSemana,
            duracionMinutos,
            ejercicios: ejercicios || [], /* Si no hay ejercicios, ponemos array vacío */
            activa: activa !== undefined ? activa : true /* Por defecto la rutina está activa */
        })

        /*Guardamos la rutina en la base de datos */
        await nuevaRutina.save()

        /* Enviamos la rutina creada al frontend */
        res.status(201).json({
            success: true,
            message: 'Rutina creada correctamente',
            data: nuevaRutina
        })
    } catch (error) {
        console.error('Error al crear rutina:', error)
        res.status(500).json({
            success: false,
            message: 'Error al crear la rutina'
        })
    }
}

/* Función para actualizar una rutina completa / PUT api/rutinas/:id */
const actualizarRutina = async (req, res) => {
    try {
        const { id } = req.params
        const { nombre, descripcion, nivel, objetivo, diasPorSemana, duracionMinutos, ejercicios, activa } = req.body

        /* Buscamos la rutina por ID y la actualizamos con los nuevos datos */
        const rutinaActualizada = await Rutina.findByIdAndUpdate(
            id,
            {
                nombre,
                descripcion,
                nivel,
                objetivo,
                diasPorSemana,
                duracionMinutos,
                ejercicios,
                activa
            },
            { new: true, runValidators: true }
        )

        /* Si no encontramos la rutina, devolvemos error */
        if (!rutinaActualizada) {
            return res.status(404).json({
                success: false,
                message: 'Rutina no encontrada'
            })
        }

        /* Enviamos la rutina actualizada al frontend */
        res.status(200).json({
            success: true,
            message: 'Rutina actualizada correctamente',
            data: rutinaActualizada
        })
    } catch (error) {
        console.error('Error al actualizar rutina:', error)
        res.status(500).json({
            success: false,
            message: 'Error al actualizar la rutina'
        })
    }
}

/* Función para eliminar una rutina / DELETE /api/rutinas/:id */
const eliminarRutina = async (req, res) => {
    try {
        const { id } = req.params
        const rutinaEliminada = await Rutina.findByIdAndDelete(id)

        /* Si no encontramos la rutina, devolvemos error */
        if (!rutinaEliminada) {
            return res.status(404).json({
                success: false,
                message: 'Rutina no encontrada'
            })
        }

        /* Enviamos confirmación de que se eliminó */
        res.status(200).json({
            success: true,
            message: 'Rutina eliminada correctamente'
        })
    } catch (error) {
        console.error('Error al eliminar rutina:', error)
        res.status(500).json({
            success: false,
            message: 'Error al eliminar la rutina'
        })
    }
}

module.exports = {
    obtenerRutinas,
    obtenerRutinaPorId,
    crearRutina,
    actualizarRutina,
    eliminarRutina
}