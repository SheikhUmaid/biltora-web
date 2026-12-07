import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import Logo from '../Logo.jsx';
import BuiltBy from '../BuiltBy.jsx';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { token, user } = await api('/auth/login', { method: 'POST', body: { email, password, role: 'engineer' } });
      onLogin(token, user);
      navigate('/account', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth">
      <Link to="/" className="back-home">
        ← Back to home
      </Link>
      <div className="auth-card">
        <Logo />
        <h1>Engineer login</h1>
        <p className="muted">Sign in with your Biltora On-site account to manage your plan.</p>
        <form onSubmit={submit}>
          <label>
            Email
            <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Password
            <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn primary" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="muted small">
          No account yet? Create one in the Biltora On-site app. Forgot your password? Reset it from the app's login screen.
        </p>
      </div>
      <BuiltBy className="auth-credit" />
    </main>
  );
}
