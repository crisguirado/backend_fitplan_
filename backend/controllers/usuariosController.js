const { Usuario } = require('../schemas')

/* Función para crear un nuevo usuario en la base de datos / POST /api/usuarios */
const crearUsuario = async (req, res) => {
    try {
        /* Extraemos los datos que vienen del formulario de registro */
        const { nombre, username, email, password, rol } = req.body

        /* Validar que todos los campos obligatorios estén completos */
        if (!nombre || !username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Todos los campos obligatorios deben estar completos'
            })
        }

        /* Verificar si ya existe un usuario con ese user o mail */
        const usuarioExistente = await Usuario.findOne({ 
            $or: [{ username }, { email }] 
        })

        /* Si ya existe, no permitimos crear uno duplicado */
        if (usuarioExistente) {
            return res.status(400).json({
                success: false,
                message: 'El usuario o email ya existe'
            })
        }

        /* Creamos el nuevo usuario con los datos recibidos */
        const nuevoUsuario = new Usuario({
            nombre,
            username,
            email,
            password,
            rol: rol || 'usuario'
        })

        /* Guardamos el usuario en la base de datos */
        await nuevoUsuario.save()

        /* Enviamos la respuesta al frontend*/
        res.status(201).json({
            success: true,
            message: 'Usuario creado correctamente',
            data: {
                nombre: nuevoUsuario.nombre,
                username: nuevoUsuario.username,
                email: nuevoUsuario.email,
                rol: nuevoUsuario.rol
            }
        })

    } catch (error) {
        /* Si algo falla, mostramos el error en consola y enviamos mensaje genérico */
        console.error('Error al crear usuario:', error)
        res.status(500).json({
            success: false,
            message: 'Error al crear el usuario'
        })
    }
}

module.exports = { crearUsuario }