import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../db.js';

const createToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET no está configurado en el .env');
  }

  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '24h' });
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Todos los campos son obligatorios' });
  }

  const existing = await pool.query('SELECT id FROM users WHERE email=$1', [email]);
  if (existing.rows.length > 0) {
    return res.status(409).json({ message: 'Email ya registrado' });
  }

  const hash = await bcrypt.hash(password, 10);

  const result = await pool.query(
    'INSERT INTO users(name,email,password) VALUES($1,$2,$3) RETURNING id, name, email',
    [name, email, hash]
  );

  const user = result.rows[0];
  const token = createToken(user.id);

  res.json({ token, user });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email y contraseña son obligatorios' });
  }

  const userResult = await pool.query('SELECT id, name, email, password FROM users WHERE email=$1', [email]);
  if (userResult.rows.length === 0) {
    return res.status(404).json({ message: 'Usuario no encontrado' });
  }

  const user = userResult.rows[0];
  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.status(401).json({ message: 'Contraseña incorrecta' });
  }

  const token = createToken(user.id);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
};
