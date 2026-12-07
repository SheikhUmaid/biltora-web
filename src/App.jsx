import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { api, getToken, setToken } from './api.js';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Account from './pages/Account.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(Boolean(getToken()));

  // Restore a saved session.
  useEffect(() => {
    if (!getToken()) return;
    api('/auth/me')
      .then(({ user: u }) => (u.role === 'engineer' ? setUser(u) : setToken(null)))
      .catch(() => setToken(null))
      .finally(() => setChecking(false));
  }, []);

  const onLogin = useCallback((token, u) => {
    setToken(token);
    setUser(u);
  }, []);
  const onLogout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing user={user} />} />
        <Route
          path="/login"
          element={checking ? <Loading /> : user ? <Navigate to="/account" replace /> : <Login onLogin={onLogin} />}
        />
        <Route
          path="/account"
          element={checking ? <Loading /> : user ? <Account user={user} onLogout={onLogout} /> : <Navigate to="/login" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

const Loading = () => <div className="center muted">Loading…</div>;
