import mongoose from 'mongoose';
import 'dotenv/config';

// Función para conectar a la base de datos
export const connectDB = async () => {
  try {
    // Intenta conectarse usando la URI de las variables de entorno
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('>>> Conectado a MongoDB');
  } catch (error) {
    // Si hay un error, lo muestra y termina el proceso
    console.error('Error al conectar a MongoDB:', error.message);
    process.exit(1);
  }
};