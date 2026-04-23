import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/loginForm.css';
import { api } from '../utils/api';

const LoginForm = ({ onClose }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await api.login({ username, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('adminUsername', data.admin.username);
      onClose?.();
      navigate('/adminComponent');
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-form-overlay" onClick={onClose}>
      <div className="login-form-container" onClick={(e) => e.stopPropagation()}>
        <div className="login-form-header">
          <h2>Вхід адміністратора</h2>
          <button className="close-btn" type="button" onClick={onClose}>
            ×
          </button>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username-modal">Логін</label>
            <input id="username-modal" value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>
          <div className="form-group">
            <label htmlFor="password-modal">Пароль</label>
            <input id="password-modal" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error ? <div className="error-message">{error}</div> : null}
          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? 'Завантаження...' : 'Увійти'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
