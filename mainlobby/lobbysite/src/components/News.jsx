import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/news.css';
import { api } from '../utils/api';

const News = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getNews()
      .then((response) => setItems((response.data || []).filter((item) => item.is_published)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="news">
        <h1 className="news__title">Новини</h1>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0' }}>
          <div style={{ width: 40, height: 40, border: '3px solid rgba(119,190,240,0.3)', borderTopColor: '#77BEF0', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        </div>
      </section>
    );
  }

  if (!items.length) {
    return (
      <section className="news">
        <h1 className="news__title">Новини</h1>
        <p style={{ opacity: 0.6 }}>Поки що немає опублікованих новин.</p>
      </section>
    );
  }

  return (
    <section className="news">
      <h1 className="news__title">Новини</h1>
      <div className="news__grid">
        {items.map((item) => (
          <Link key={item.id} to={`/news/${item.id}`} className="news__card news__card--link">
            <div className="news__image-wrap">
              {item.image_url
                ? <img className="news__image" src={api.createAssetUrl(item.image_url)} alt={item.title} />
                : <div className="news__image-placeholder" />}
            </div>
            <div className="news__content">
              <span className="news__date">{item.published_date}</span>
              <h2 className="news__card-title">{item.title}</h2>
              <p className="news__card-excerpt">{item.content}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default News;
