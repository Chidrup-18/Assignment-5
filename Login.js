import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      navigate(user.role === 'admin' ? '/admin/menu' : '/menu');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <h2>Welcome <span>Back</span></h2>
      {error && <div className="form-error">{error}</div>}
      <form onSubmit={handle}>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={form.email} required
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="your@email.com" />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={form.password} required
            onChange={e => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••" />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem' }} disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
      <div className="form-footer">
        No account? <Link to="/register">Register here</Link>
      </div>
      <div className="form-footer" style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
        Admin login: admin@food.com / admin123
      </div>
    </div>
  );
}
