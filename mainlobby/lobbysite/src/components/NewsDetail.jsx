import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import arrow from '../pict/Arrow_3.svg';
import '../css/newsdetail.css';

const NewsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getNewsById(id)
      .then((data) => setItem(data.data || data))
      .catch(() => setItem(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="detail-loading"><div className="detail-spinner"></div></div>;
  if (!item) return <div className="detail-notfound"><p>Новину не знайдено.</p><button onClick={() => navigate(-1)} className="detail-back-btn"><img src={arrow} alt="назад" /></button></div>;

  return (
    <article className="detail-page">
      {item.image_url && (
        <div className="detail-page__hero">
          <img src={api.createAssetUrl(item.image_url)} alt={item.title} />
        </div>
      )}
      <div className="detail-page__body">
        <span className="detail-page__date">{item.published_date}</span>
        <h1 className="detail-page__title">{item.title}</h1>
        <p className="detail-page__text">{item.content}</p>
        <button className="detail-back-btn" onClick={() => navigate(-1)}>
          <img src={arrow} alt="назад" />
        </button>
      </div>
    </article>
  );
};

export default NewsDetail;
