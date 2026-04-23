import fs from 'fs/promises';
import path from 'path';

const writeQueues = new Map();

export async function ensureJsonFile(filePath, fallback) {
  try {
    await fs.access(filePath);
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), 'utf-8');
  }
}

export async function readJson(filePath, fallback) {
  await ensureJsonFile(filePath, fallback);
  const content = await fs.readFile(filePath, 'utf-8');

  if (!content.trim()) {
    return fallback;
  }

  return JSON.parse(content);
}

export async function writeJson(filePath, data) {
  const previous = writeQueues.get(filePath) || Promise.resolve();

  const next = previous.then(async () => {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  });

  writeQueues.set(filePath, next.catch(() => {}));
  await next;
}

export function nowIso() {
  return new Date().toISOString();
}

export function createId() {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}
