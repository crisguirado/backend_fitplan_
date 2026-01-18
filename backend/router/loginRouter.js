const express = require('express')
const router = express.Router()
const {middleware404, middleware500} = require('../middlewares/error.middleware')
const { Usuario } = require('../schemas')


/* Función para manejar el login / POST /login */
const login = async (req, res) => {
    try {
        const { username, password } = req.body

        /* Validar que vengan los datos */
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username y password son requeridos'
            })
        }

        /* Buscar usuario en la BD */
        const usuario = await Usuario.findOne({ username })

        if (!usuario) {
            return res.status(401).json({
                success: false,
                message: 'Usuario y/o contraseña incorrectos'
            })
        }

        if (usuario.password !== password) {
            return res.status(401).json({
                success: false,
                message: 'Usuario y/o contraseña incorrectos'
            })
        }

        /* Login exitoso - enviamos datos del usuario */
        res.status(200).json({
            success: true,
            message: 'Login exitoso',
            data: {
                nombre: usuario.nombre,
                username: usuario.username,
                email: usuario.email,
                rol: usuario.rol
            }
        })

    } catch (error) {
        console.error('Error en login:', error)
        res.status(500).json({
            success: false,
            message: 'Error en el servidor'
        })
    }
}

/* Ruta POST /login  */
router.post('/', login)
router.use(middleware404)
router.use(middleware500)

module.exports = router