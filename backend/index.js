console.clear()
console.log('Iniciando servidor...')

/* Importar librerías necesarioas */
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const dotenv = require('dotenv')

const { middleware404, middleware500 } = require('./middlewares/error.middleware')
const loginRouter = require('./router/loginRouter')
const router = require('./router/rutinasRouter')

/* Cargar variables de entorno del archivo .env */
dotenv.config()

/* Puerto y URL de la BD */
const PORT = process.env.PORT || 3000
const DATABASE_URL = process.env.DATABASE_URL

/* Funcion para conectar con MongoDB */
const conectar = async () => {
    await mongoose
        .connect(DATABASE_URL)
        .then(() => console.log('Conectado a MongoDB'))
        .catch((error) => console.log(error))
}

conectar()

/* Iniciar Express */
const app = express()

/* RUTAS API */
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

/* Ruta prueba */
app.get('/', (req, res) => {
    res.json({ message: 'Bienvenidx a la API de FitPlan' })
})


app.use(`/login`, loginRouter)
app.use(`/rutinas`, router)

/* Middlewares de error, siempre al final*/
app.use(middleware404)
app.use(middleware500)

app.listen(PORT, () => {
    console.log(`Mi servidor se está ejecutando en http://localhost:${PORT}`)
})

