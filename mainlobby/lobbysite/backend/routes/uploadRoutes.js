import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, '..', 'uploads');

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname || '');
    const safeName = path.basename(file.originalname, extension).replace(/[^a-zA-Z0-9_-]/g, '-');
    cb(null, `${Date.now()}-${safeName}${extension}`);
  }
});

const upload = multer({ storage });

router.post('/', authMiddleware, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Image is required' });
  }

  return res.json({
    success: true,
    url: `/uploads/${req.file.filename}`
  });
});

export default router;
