import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { loginUser } from '../api/products';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../components/styles.css';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm]     = useState({ email: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await loginUser(form);
      if (res.token) {
        login(res.user, res.token);
        navigate(res.user.role === 'admin' ? '/admin' : '/');
      } else {
        setError(res.message || 'Login failed');
      }
    } catch {
      setError('Server error. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div>
      <Header cartItems={[]} />
      <main style={{ background: '#F7F7F7', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: '#fff', border: '1px solid #E8E8E8', borderRadius: 12, padding: 40, width: '100%', maxWidth: 420 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Sign in</h2>
          <p style={{ color: '#8B96A5', fontSize: 14, marginBottom: 24 }}>
            New user? <Link to="/register" style={{ color: '#0D6EFD' }}>Create an account</Link>
          </p>

          {error && (
            <div style={{ background: '#FFF5F5', border: '1px solid #FA3434', borderRadius: 6, padding: '10px 14px', color: '#FA3434', fontSize: 13, marginBottom: 16 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>Email address</label>
              <input
                type="email" required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="Enter your email"
                style={{ width: '100%', border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '10px 14px', fontSize: 14, boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>Password</label>
              <input
                type="password" required
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="Enter your password"
                style={{ width: '100%', border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '10px 14px', fontSize: 14, boxSizing: 'border-box' }}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              style={{ background: '#0D6EFD', color: '#fff', border: 'none', borderRadius: 6, padding: '12px', fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}