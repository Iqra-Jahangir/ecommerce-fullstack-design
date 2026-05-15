import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { registerUser } from '../api/products';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../components/styles.css';

export default function RegisterPage() {
  const { login }   = useAuth();
  const navigate    = useNavigate();
  const [form, setForm]     = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const res = await registerUser({ name: form.name, email: form.email, password: form.password });
      if (res.token) {
        login(res.user, res.token);
        navigate('/');
      } else {
        setError(res.message || 'Registration failed');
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
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Create account</h2>
          <p style={{ color: '#8B96A5', fontSize: 14, marginBottom: 24 }}>
            Already have an account? <Link to="/login" style={{ color: '#0D6EFD' }}>Sign in</Link>
          </p>

          {error && (
            <div style={{ background: '#FFF5F5', border: '1px solid #FA3434', borderRadius: 6, padding: '10px 14px', color: '#FA3434', fontSize: 13, marginBottom: 16 }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { label: 'Full name', key: 'name', type: 'text', placeholder: 'Enter your name' },
              { label: 'Email address', key: 'email', type: 'email', placeholder: 'Enter your email' },
              { label: 'Password', key: 'password', type: 'password', placeholder: 'Minimum 6 characters' },
              { label: 'Confirm password', key: 'confirm', type: 'password', placeholder: 'Repeat your password' },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>{f.label}</label>
                <input
                  type={f.type} required
                  value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  placeholder={f.placeholder}
                  style={{ width: '100%', border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '10px 14px', fontSize: 14, boxSizing: 'border-box' }}
                />
              </div>
            ))}
            <button
              type="submit"
              disabled={loading}
              style={{ background: '#0D6EFD', color: '#fff', border: 'none', borderRadius: 6, padding: '12px', fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}