import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js'; // <-- CORRECCIÓN APLICADA AQUÍ

// --- Registrar un nuevo usuario ---
export async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    // Verificar si el email ya está registrado
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }

    // Encriptar contraseña antes de guardar
    const hash = await bcrypt.hash(password, 10);

    // Crear nuevo usuario en la BD
    const user = await User.create({ username, email, password: hash });

    // Respuesta exitosa
    return res.status(201).json({ message: 'Usuario registrado exitosamente', user });
  } catch (error) {
    console.error('Error en el registro:', error.message);
    return res.status(500).json({ error: 'Error en el servidor' });
  }
}

// --- Iniciar sesión ---
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Buscar usuario por email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Comparar contraseñas
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Crear y firmar el token JWT
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    // Respuesta exitosa
    return res.json({ message: 'Autenticación exitosa', token });
  } catch (error) {
    console.error('Error en el login:', error.message);
    return res.status(500).json({ error: 'Error en el servidor' });
  }
}