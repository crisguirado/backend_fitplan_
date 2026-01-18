/* Para rutas no encontradas y manejo de errores */

/* Middleware para error 404 - URL no encontrada */
const middleware404 = (req, res, next) => {
    const error = new Error(`Ruta ${req.originalUrl} no encontrada`)
    res.status(404)
    next(error) /* Pasa el error al middleware500 */
}

/* Middleware para error 500 - Error del servidor */
const middleware500 = (err, req, res, next) => {
    console.error('Error del servidor:', err)
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode
    res.status(statusCode).json({
        success: false,
        message: err.message || 'Error interno del servidor',
        error: process.env.NODE_ENV === 'production' ? 'Internal Server Error' : err.stack
    })
}

module.exports = {
    middleware404,
    middleware500
}