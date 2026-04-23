import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../utils/api';
import '../css/actual.css';

const Actual = () => {
  const [newsItems, setNewsItems] = useState([]);
  const [eventItems, setEventItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [newsResponse, eventsResponse] = await Promise.all([api.getNews(), api.getEvents()]);
        setNewsItems((newsResponse.data || []).filter((item) => item.is_published));
        setEventItems((eventsResponse.data || []).filter((item) => item.is_published));
      } catch (err) {
        setError(err.message || 'Не вдалося завантажити актуальне');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const sortedNews = useMemo(() =>
    [...newsItems].sort((a, b) =>
      new Date(b.published_date || b.created_at || 0) - new Date(a.published_date || a.created_at || 0)
    ).slice(0, 6),
    [newsItems]
  );

  const nearestEvents = useMemo(() =>
    [...eventItems].sort((a, b) =>
      new Date(a.event_date || a.created_at || 0) - new Date(b.event_date || b.created_at || 0)
    ).slice(0, 4),
    [eventItems]
  );

  const [featuredNews, ...restNews] = sortedNews;

  return (
    <section className="actual-page">
      <div className="actual-page__header">
        <h1>Актуальне</h1>
      </div>

      {loading && (
        <div className="actual-page__loading">
          <div className="actual-page__spinner"></div>
        </div>
      )}

      <div className="actual-page__grid">
        {/* News section */}
        <div className="actual-page__section">
          <div className="actual-page__section-head">
            <h2>Останні новини</h2>
            <Link to="/news">Усі новини</Link>
          </div>

          {sortedNews.length ? (
            <div className="actual-page__items">
              {/* Featured first news */}
              {featuredNews && (
                <Link to="/news" className="actual-page__card actual-page__card--featured">
                  {featuredNews.image && (
                    <div className="actual-page__card-img">
                      <img src={featuredNews.image} alt={featuredNews.title} />
                    </div>
                  )}
                  <div className="actual-page__card-body">
                    <span className="actual-page__meta">{featuredNews.published_date || 'Без дати'}</span>
                    <h3>{featuredNews.title}</h3>
                    <p>{featuredNews.content}</p>
                  </div>
                </Link>
              )}

              {/* Rest as compact list */}
              {restNews.map((item) => (
                <Link to="/news" key={`news-${item.id}`} className="actual-page__card actual-page__card--list">
                  {item.image && (
                    <div className="actual-page__card-thumb">
                      <img src={item.image} alt={item.title} />
                    </div>
                  )}
                  <div className="actual-page__card-body">
                    <span className="actual-page__meta">{item.published_date || 'Без дати'}</span>
                    <h3>{item.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          ) : <p>Поки що немає опублікованих новин.</p>}
        </div>

        {/* Calendar section - hidden on mobile (moved to separate /calendar route) */}
        <div className="actual-page__section actual-page__section--calendar">
          <div className="actual-page__section-head">
            <h2>Календар подій</h2>
            <Link to="/calendar">Усі події</Link>
          </div>
          <div className="actual-page__items">
            {nearestEvents.length ? nearestEvents.map((item) => (
              <Link to="/calendar" key={`event-${item.id}`} className="actual-page__card actual-page__card--list">
                {item.image && (
                  <div className="actual-page__card-thumb">
                    <img src={item.image} alt={item.title} />
                  </div>
                )}
                <div className="actual-page__card-body">
                  <span className="actual-page__meta">{item.event_date || 'Без дати'}</span>
                  <h3>{item.title}</h3>
                </div>
              </Link>
            )) : <p>Поки що немає опублікованих подій.</p>}
          </div>
        </div>
      </div>

      {/* Mobile-only hint links to separate sections */}
      <div className="actual-page__mobile-nav">
        <Link to="/news" className="actual-page__mobile-nav-btn">Новини</Link>
        <Link to="/calendar" className="actual-page__mobile-nav-btn">Календар подій</Link>
      </div>
    </section>
  );
};

export default Actual;
