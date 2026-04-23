import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import '../css/calendar.css';
import Arrow from '../pict/arrow.svg';
import { api } from '../utils/api';

const Calendar = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') === 'past' ? 'past' : 'future');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.getEvents();
        setItems((response.data || []).filter((item) => item.is_published));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const { futureEvents, pastEvents } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const future = [];
    const past = [];

    items.forEach((item) => {
      const itemDate = new Date(item.event_date);
      if (itemDate >= today) {
        future.push(item);
      } else {
        past.push(item);
      }
    });

    future.sort((a, b) => new Date(a.event_date) - new Date(b.event_date));
    past.sort((a, b) => new Date(b.event_date) - new Date(a.event_date));

    return { futureEvents: future, pastEvents: past };
  }, [items]);

  const visibleItems = activeTab === 'future' ? futureEvents : pastEvents;

  return (
    <section>
      <h2>Календар подій</h2>
      <div className="calendar__container">
        <div className="calendar__btns">
          <button
            type="button"
            className={`calendar__tab-btn ${activeTab === 'future' ? 'active' : ''}`}
            onClick={() => setActiveTab('future')}
          >
            Майбутні події
          </button>
          <button
            type="button"
            className={`calendar__tab-btn ${activeTab === 'past' ? 'active' : ''}`}
            onClick={() => setActiveTab('past')}
          >
            Минулі події
          </button>
        </div>

        <div className="calendar__events">
          {loading ? <p>Завантаження...</p> : null}

          {visibleItems.map((item) => (
<article key={item.id} className="calendar__event calendar__event--clickable">
              <div>
                <div className="calendar__event-title">{item.title}</div>
                <p>{item.content}</p>
                <div className="calendar__event-date">
                  <span>{item.event_date}</span>
                </div>
              </div>
              <Link to={`/calendar/${item.id}`} className="police-btn" aria-label="open event">
                <img src={Arrow} alt="arrow" />
              </Link>
            </article>
          ))}
          {!loading && !visibleItems.length ? <p>Поки що немає подій.</p> : null}
        </div>
      </div>
    </section>
  );
};

export default Calendar;
