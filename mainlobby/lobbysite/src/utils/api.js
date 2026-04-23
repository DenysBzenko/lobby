const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001';

function createUrl(path) {
  if (path.startsWith('http')) {
    return path;
  }

  return `${BACKEND_URL}${path}`;
}

async function request(path, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(createUrl(path), {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

export const api = {
  baseUrl: BACKEND_URL,
  createAssetUrl: createUrl,
  login: (payload) => request('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  getNews: (params = '') => request(`/api/news${params}`),
  getNewsById: (id, params = '') => request(`/api/news/${id}${params}`),
  createNews: (payload) => request('/api/news', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  updateNews: (id, payload) => request(`/api/news/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  }),
  deleteNews: (id) => request(`/api/news/${id}`, { method: 'DELETE' }),
  getEvents: (params = '') => request(`/api/events${params}`),
  getEventById: (id, params = '') => request(`/api/events/${id}${params}`),
  createEvent: (payload) => request('/api/events', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  updateEvent: (id, payload) => request(`/api/events/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  }),
  deleteEvent: (id) => request(`/api/events/${id}`, { method: 'DELETE' }),
  uploadImage: (formData) => request('/api/upload', {
    method: 'POST',
    body: formData
  })
};
