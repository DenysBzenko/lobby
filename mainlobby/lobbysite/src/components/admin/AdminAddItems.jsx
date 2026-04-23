import { useEffect, useMemo, useState } from 'react';
import { api } from '../../utils/api';

const initialState = {
  title: '',
  content: '',
  image_url: '',
  published_date: '',
  event_date: '',
  is_published: true
};

const labels = {
  news: {
    title: 'Новини',
    dateField: 'published_date',
    dateLabel: 'Дата публікації'
  },
  events: {
    title: 'Події',
    dateField: 'event_date',
    dateLabel: 'Дата події'
  }
};

function getApi(type) {
  return type === 'news'
    ? {
        list: () => api.getNews('?includeDrafts=true'),
        create: api.createNews,
        update: api.updateNews,
        remove: api.deleteNews
      }
    : {
        list: () => api.getEvents('?includeDrafts=true'),
        create: api.createEvent,
        update: api.updateEvent,
        remove: api.deleteEvent
      };
}

const AdminAddItems = ({ type }) => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialState);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const config = useMemo(() => labels[type], [type]);
  const currentApi = useMemo(() => getApi(type), [type]);

  const resetForm = () => {
    setForm({
      ...initialState,
      [config.dateField]: ''
    });
    setEditingId(null);
  };

  const loadItems = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await currentApi.list();
      setItems(response.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    resetForm();
    loadItems();
  }, [type]);

  const handleChange = (event) => {
    const { name, value, type: inputType, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: inputType === 'checkbox' ? checked : value
    }));
  };

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('image', file);
      const response = await api.uploadImage(formData);
      setForm((prev) => ({ ...prev, image_url: response.url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      ...initialState,
      title: item.title || '',
      content: item.content || '',
      image_url: item.image_url || '',
      [config.dateField]: item[config.dateField] ? item[config.dateField].slice(0, 10) : '',
      is_published: Boolean(item.is_published)
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Видалити запис?');
    if (!confirmed) return;

    try {
      await currentApi.remove(id);
      await loadItems();
      if (editingId === id) {
        resetForm();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      const payload = {
        title: form.title,
        content: form.content,
        image_url: form.image_url,
        [config.dateField]: form[config.dateField],
        is_published: form.is_published
      };

      if (editingId) {
        await currentApi.update(editingId, payload);
      } else {
        await currentApi.create(payload);
      }

      resetForm();
      await loadItems();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-manager">
      <div className="admin-manager__form-card">
        <h2>{editingId ? `Редагувати ${config.title.slice(0, -1).toLowerCase()}` : `Створити ${config.title.slice(0, -1).toLowerCase()}`}</h2>
        <form className="admin-manager__form" onSubmit={handleSubmit}>
          <input name="title" placeholder="Заголовок" value={form.title} onChange={handleChange} required />
          <textarea name="content" placeholder="Текст" rows="8" value={form.content} onChange={handleChange} required />
          <input type="date" name={config.dateField} value={form[config.dateField]} onChange={handleChange} required />
          <div className="admin-manager__upload-row">
            <input type="file" accept="image/*" onChange={handleUpload} />
            <input name="image_url" placeholder="URL фото" value={form.image_url} onChange={handleChange} />
          </div>
          <label className="admin-manager__checkbox">
            <input type="checkbox" name="is_published" checked={form.is_published} onChange={handleChange} />
            Опубліковано
          </label>
          {form.image_url ? (
            <img className="admin-manager__preview" src={api.createAssetUrl(form.image_url)} alt="preview" />
          ) : null}
          {error ? <div className="error-message">{error}</div> : null}
          <div className="admin-manager__actions">
            <button type="submit" disabled={saving || uploading}>
              {saving ? 'Збереження...' : editingId ? 'Оновити' : 'Створити'}
            </button>
            <button type="button" onClick={resetForm} className="admin-manager__secondary-btn">
              Очистити
            </button>
          </div>
        </form>
      </div>

      <div className="admin-manager__list-card">
        <div className="admin-manager__list-head">
          <h2>{config.title}</h2>
          <span>{loading ? 'Завантаження...' : `${items.length} записів`}</span>
        </div>
        <div className="admin-manager__list">
          {items.map((item) => (
            <article key={item.id} className="admin-manager__item">
              <div className="admin-manager__item-main">
                <h3>{item.title}</h3>
                <p>{item.content}</p>
                <small>
                  {config.dateLabel}: {item[config.dateField]}
                </small>
                <small>{item.is_published ? 'Опубліковано' : 'Чернетка'}</small>
              </div>
              <div className="admin-manager__item-actions">
                <button type="button" onClick={() => handleEdit(item)}>Редагувати</button>
                <button type="button" onClick={() => handleDelete(item.id)} className="admin-manager__danger-btn">
                  Видалити
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAddItems;
