import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../pict/Logo.svg';
import '../css/header.css';
import LoginForm from './LoginForm';
import { api } from '../utils/api';

const Header = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(Boolean(localStorage.getItem('token')));
  const [newsItems, setNewsItems] = useState([]);
  const [eventItems, setEventItems] = useState([]);

  useEffect(() => {
    const loadActualItems = async () => {
      try {
        const [newsResponse, eventsResponse] = await Promise.all([api.getNews(), api.getEvents()]);

        const publishedNews = (newsResponse.data || [])
          .filter((item) => item.is_published)
          .sort((a, b) => new Date(b.published_date || b.created_at || 0) - new Date(a.published_date || a.created_at || 0))
          .slice(0, 3);

        const upcomingEvents = (eventsResponse.data || [])
          .filter((item) => item.is_published)
          .sort((a, b) => new Date(a.event_date || a.created_at || 0) - new Date(b.event_date || b.created_at || 0))
          .slice(0, 3);

        setNewsItems(publishedNews);
        setEventItems(upcomingEvents);
      } catch (error) {
        console.error('Failed to load actual items', error);
      }
    };

    loadActualItems();
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="header__container">
      <Link to="/" className="header__logo" onClick={closeMenu}>
        <img src={logo} alt="LobbyCo" />
      </Link>

      <div className={`header__burger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
        <span />
        <span />
        <span />
      </div>

      <nav className={`header__nav ${isOpen ? 'active' : ''}`}>
        <ul>
          <li className="header__nav__plan"><Link to="/" onClick={closeMenu}>План 2026</Link></li>
          <li className="header__about-us"><Link to="/about-us" onClick={closeMenu}>Про нас</Link></li>
          <li className="header__nav__membership"><Link to="/membership" onClick={closeMenu}>Членство</Link></li>
          <li className="header__nav__actual">
            <Link to="/actual" onClick={closeMenu}>Актуальне</Link>
            <div className="header__actual__dropdown">
              <div className="header__actual__section">
                <Link to="/news" className="header__actual__section-title" onClick={closeMenu}>Новини</Link>
                <ul>
                  {newsItems.length ? newsItems.map((item) => (
                    <li key={`news-${item.id}`}>
                      <Link to="/news" onClick={closeMenu}>{item.title}</Link>
                    </li>
                  )) : <li className="header__actual__empty">Поки що немає новин</li>}
                </ul>
              </div>
              <div className="header__actual__section">
                <Link to="/calendar" className="header__actual__section-title" onClick={closeMenu}>Календар подій</Link>
                <ul>
                  {eventItems.length ? eventItems.map((item) => (
                    <li key={`event-${item.id}`}>
                      <Link to="/calendar" onClick={closeMenu}>{item.title}</Link>
                    </li>
                  )) : <li className="header__actual__empty">Поки що немає подій</li>}
                </ul>
              </div>
            </div>
          </li>
          <li className="header__nav__resources"><Link to="/resources" onClick={closeMenu}>Ресурси</Link></li>
          <li className="header__nav__news"><Link to="/news" onClick={closeMenu}>Новини</Link></li>
          <li className="header__nav__calendar"><Link to="/calendar" onClick={closeMenu}>Календар подій</Link></li>
        </ul>
        <div className="header__lang">
          <span className="header__lang__ua">UA</span>
          <span className="header__lang__separator"> / </span>
          <a href="#" className="header__lang__en" onClick={(e) => e.preventDefault()}>EN</a>
          <button
            className="button button--hidden-admin"
            type="button"
            aria-label="Admin"
            onClick={() => {
              if (isAdminLoggedIn) {
                navigate('/adminComponent');
              } else {
                setIsLoginModalOpen(true);
              }
            }}
          />
        </div>
      </nav>

      {isLoginModalOpen ? (
        <LoginForm
          onClose={() => {
            setIsLoginModalOpen(false);
            setIsAdminLoggedIn(Boolean(localStorage.getItem('token')));
          }}
        />
      ) : null}
    </header>
  );
};

export default Header;
