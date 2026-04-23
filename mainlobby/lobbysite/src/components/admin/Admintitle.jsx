const Admintitle = ({ username, onLogout }) => {
  return (
    <div className="admin__topbar">
      <div>
        <h1>Адмінка</h1>
        <p>Увійшов: {username}</p>
      </div>
      <button type="button" className="admin__logout-btn" onClick={onLogout}>
        Вийти
      </button>
    </div>
  );
};

export default Admintitle;
