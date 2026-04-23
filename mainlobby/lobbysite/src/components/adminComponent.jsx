import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminTitle from './admin/Admintitle';
import AdminList from './admin/AdminAddItems';
import '../css/admincomponent.css';

const adminTabs = [
  { key: 'news', label: 'Новини' },
  { key: 'events', label: 'Події' }
];

const AdminComponent = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('news');
  const navigate = useNavigate();
  const username = useMemo(() => localStorage.getItem('adminUsername') || 'admin', []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminUsername');
    onLogout?.();
    navigate('/', { replace: true });
  };

  return (
    <div className="admin__container">
      <AdminTitle username={username} onLogout={handleLogout} />
      <div className="admin__field">
        <div className="option-items">
          {adminTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`option-field ${activeTab === tab.key ? 'option-field--active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="admin__content">
          <AdminList type={activeTab} />
        </div>
      </div>
    </div>
  );
};

export default AdminComponent;
