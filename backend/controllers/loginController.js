const { Usuario } = require('../schemas')

/* Función para manejar el inicio de sesión de los usuarios / POST /api/login */
const login = async (req, res) => {
    try {
        const { username, password } = req.body

        /* Para poder ver en consola los datos que llegan del frontend */
        console.log('=== LOGIN ATTEMPT ===')
        console.log('Username recibido:', username)
        console.log('Password recibido:', password)

        /* Validar que el usuario haya enviado ambos campos*/
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username y password son requeridos'
            })
        }

        /* Buscar en la BBDD si existe un usuario con ese user */
        const usuario = await Usuario.findOne({ username })

        /* Log para confirmar si encontramos el usuario o no */
        console.log('Usuario encontrado:', usuario)

        /* Se informa de error de credenciales incorrectas cuando np coinciden */
        if (!usuario) {
            return res.status(401).json({
                success: false,
                message: 'Usuario y/o contraseña incorrectos'
            })
        }

        /* Para poder ver en consola si las contraseñas coinciden */
        console.log('Password en BD:', usuario.password)
        console.log('Comparación:', usuario.password === password)

        /* Comparar la contraseña que envió el usuario con la que está guardada en la BBDD*/
        if (usuario.password !== password) {
            return res.status(401).json({
                success: false,
                message: 'Usuario y/o contraseña incorrectos'
            })
        }

        /*Si todo salió bien, enviamos los datos del usuario al frontend*/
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
        /* Si hay algún error del servidor, lo mostramos en consola y enviamos mensaje genérico de aviso*/
        console.error('Error en login:', error)
        res.status(500).json({
            success: false,
            message: 'Error en el servidor'
        })
    }
}

module.exports = { login }