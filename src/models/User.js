import { Schema, model } from 'mongoose';

// Definición del esquema para los usuarios
const userSchema = new Schema(
  {
    // Campo para el nombre de usuario
    username: {
      type: String,
      required: true,
      trim: true, // Elimina espacios en blanco al inicio y al final
    },
    // Campo para el correo electrónico
    email: {
      type: String,
      required: true,
      unique: true, // Asegura que no haya dos usuarios con el mismo email
      trim: true,
    },
    // Campo para la contraseña
    password: {
      type: String,
      required: true,
    },
  },
  {
    // Añade automáticamente las fechas de creación y actualización
    timestamps: true,
  }
);

// Exporta el modelo 'User' para poder usarlo en otras partes de la aplicación
export default model('User', userSchema);