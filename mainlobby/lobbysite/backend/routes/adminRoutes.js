import express from 'express';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';
import { readJson } from '../utils/fileStore.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const adminFile = path.join(__dirname, '..', 'data', 'admin.json');

router.post('/login', async (req, res) => {
  const { username, password } = req.body ?? {};

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password are required' });
  }

  const admin = await readJson(adminFile, {
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD || 'admin123'
  });

  if (admin.username !== username || admin.password !== password) {
    return res.status(401).json({ success: false, message: 'Invalid username or password' });
  }

  const token = jwt.sign(
    { username: admin.username, role: 'admin' },
    process.env.JWT_SECRET || 'change_me_super_secret',
    { expiresIn: '24h' }
  );

  return res.json({
    success: true,
    token,
    admin: { username: admin.username }
  });
});

export default router;
