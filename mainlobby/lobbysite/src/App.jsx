import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Main from './components/Main';
import AdminComponent from './components/adminComponent';
import LoginPage from './components/LoginPage';
import './App.css';
import './css/app.css';

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsAdminLoggedIn(Boolean(localStorage.getItem('token')));
    setIsLoading(false);
  }, []);

  const ProtectedRoute = ({ children }) => {
    if (!isAdminLoggedIn) {
      return <Navigate to="/admin" replace />;
    }

    return children;
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/admin" element={<LoginPage onLogin={() => setIsAdminLoggedIn(true)} />} />
      <Route
        path="/adminComponent"
        element={
          <ProtectedRoute>
            <AdminComponent onLogout={() => setIsAdminLoggedIn(false)} />
          </ProtectedRoute>
        }
      />
      <Route
        path="*"
        element={
          <div className="app">
            <Header />
            <Main />
            <Footer />
          </div>
        }
      />
    </Routes>
  );
}

export default App;
