import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { api } from '../../services/api';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('admin@vrudammglobal.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.adminLogin(email, password);
      localStorage.setItem('vrudamm_admin_token', res.token);
      localStorage.setItem('vrudamm_admin_user', JSON.stringify(res.admin));
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-wrap">
      <div className="admin-login-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <Lock size={22} color="#173D32" />
          <h1 style={{ fontSize: '1.75rem', margin: 0 }}>Vrudamm Global Admin</h1>
        </div>
        <p style={{ fontSize: '0.9rem', marginBottom: 20 }}>
          Sign in to manage products, categories, page content, insights, FAQs, inquiries, SEO, and
          chatbot knowledge.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="form-group">
            <label htmlFor="admin-email">Admin Email</label>
            <input
              id="admin-email"
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In to Admin Panel'}
          </button>
        </form>

        <div style={{ marginTop: 18, fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
          Demo credentials: <code>admin@vrudammglobal.com</code> / <code>VrudammAdmin@2026</code>
          <div style={{ marginTop: 10 }}>
            <Link to="/" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

