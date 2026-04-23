import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import authMiddleware from '../middleware/authMiddleware.js';
import { createId, nowIso, readJson, writeJson } from '../utils/fileStore.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function sortItems(items, dateField) {
  return [...items].sort((a, b) => {
    const aDate = new Date(a[dateField] || a.created_at || 0).getTime();
    const bDate = new Date(b[dateField] || b.created_at || 0).getTime();
    return bDate - aDate;
  });
}

export default function createContentRouter(type) {
  const router = express.Router();
  const filePath = path.join(__dirname, '..', 'data', `${type}.json`);
  const dateField = type === 'news' ? 'published_date' : 'event_date';

  router.get('/', async (req, res) => {
    const includeDrafts = req.query.includeDrafts === 'true';
    const items = await readJson(filePath, []);
    const result = includeDrafts ? items : items.filter((item) => item.is_published);
    return res.json({ success: true, data: sortItems(result, dateField) });
  });

  router.get('/:id', async (req, res) => {
    const includeDrafts = req.query.includeDrafts === 'true';
    const items = await readJson(filePath, []);
    const item = items.find((entry) => entry.id === req.params.id);

    if (!item || (!includeDrafts && !item.is_published)) {
      return res.status(404).json({ success: false, message: `${type.slice(0, -1)} not found` });
    }

    return res.json({ success: true, data: item });
  });

  router.post('/', authMiddleware, async (req, res) => {
    const payload = req.body ?? {};

    if (!payload.title || !payload.content || !payload[dateField]) {
      return res.status(400).json({
        success: false,
        message: 'title, content and date are required'
      });
    }

    const items = await readJson(filePath, []);
    const timestamp = nowIso();
    const item = {
      id: createId(),
      title: payload.title,
      content: payload.content,
      image_url: payload.image_url || '',
      [dateField]: payload[dateField],
      is_published: Boolean(payload.is_published),
      created_at: timestamp,
      updated_at: timestamp
    };

    items.unshift(item);
    await writeJson(filePath, items);
    return res.status(201).json({ success: true, data: item });
  });

  router.put('/:id', authMiddleware, async (req, res) => {
    const payload = req.body ?? {};
    const items = await readJson(filePath, []);
    const index = items.findIndex((entry) => entry.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: `${type.slice(0, -1)} not found` });
    }

    if (!payload.title || !payload.content || !payload[dateField]) {
      return res.status(400).json({
        success: false,
        message: 'title, content and date are required'
      });
    }

    items[index] = {
      ...items[index],
      title: payload.title,
      content: payload.content,
      image_url: payload.image_url || '',
      [dateField]: payload[dateField],
      is_published: Boolean(payload.is_published),
      updated_at: nowIso()
    };

    await writeJson(filePath, items);
    return res.json({ success: true, data: items[index] });
  });

  router.delete('/:id', authMiddleware, async (req, res) => {
    const items = await readJson(filePath, []);
    const index = items.findIndex((entry) => entry.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: `${type.slice(0, -1)} not found` });
    }

    const [removed] = items.splice(index, 1);
    await writeJson(filePath, items);
    return res.json({ success: true, data: removed });
  });

  return router;
}
