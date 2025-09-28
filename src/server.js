// src/server.js

import 'dotenv/config'; // <-- ESTA LÍNEA AHORA ESTÁ PRIMERO
import app from './app.js';
import { connectDB } from './config/db.js';

// Función principal que arranca la aplicación
async function main() {
  // 1. Llama a la función para conectar a la base de datos y espera a que termine
  await connectDB();

  // 2. Una vez conectado, pone el servidor a escuchar en el puerto definido en .env
  app.listen(process.env.PORT, () => {
    console.log(`>>> Servidor corriendo en http://localhost:${process.env.PORT}`);
  });
}

// Llama a la función principal para que todo se ponga en marcha
main();