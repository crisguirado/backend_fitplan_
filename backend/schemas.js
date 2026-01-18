/*Definición de modelos de user y rutina de Mongoose para la base de datos MongoDB. Hay varios que no he usado para el proyecto, pero no he borrdo porque quiero seguir desarrollando la app y sí los usaré más adelante.*/

const mongoose = require('mongoose')

/* Schema user */
const UsuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true
    },
    username: {
      type: String,
      required: [true, 'El user es obligatorio'],
      unique: true,
      trim: true,
      lowercase: true
    },
    email: {
      type: String,
      required: [true, 'El mail es obligatorio'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'El formato del mail no es válido']
    },
    password: {
      type: String,
      required: [true, 'La contraseña es obligatoria']
    },
    rol: {
      type: String,
      enum: ['usuario', 'admin'],
      default: 'usuario'
    },
    fechaCreacion: {
      type: Date,
      default: Date.now
    }
  },
  {
    collection: 'usuario',
    timestamps: true
  }
)

/* Schema rutina */
const RutinaSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre de la rutina es obligatorio'],
      trim: true
    },
    descripcion: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true
    },
    nivel: {
      type: String,
      enum: ['Principiante', 'Intermedio', 'Avanzado'],
      required: [true, 'El nivel es obligatorio']
    },
    objetivo: {
      type: String,
      required: [true, 'El objetivo es obligatorio'],
      trim: true
    },
    diasPorSemana: {
      type: Number,
      required: [true, 'Los días por semana son obligatorios'],
      min: [1, 'Mínimo 1 día por semana'],
      max: [7, 'Máximo 7 días por semana']
    },
    duracionMinutos: {
      type: Number,
      required: [true, 'La duración es obligatoria'],
      min: [1, 'La duración debe ser al menos 1 minuto']
    },
    ejercicios: {
      type: [String],
      default: []
    },
    activa: {
      type: Boolean,
      default: true
    }
  },
  {
    collection: 'rutinas',
    timestamps: true
  }
)


const Usuario = mongoose.model('Usuario', UsuarioSchema)
const Rutina = mongoose.model('Rutina', RutinaSchema)

module.exports = {
  Usuario,
  Rutina
}