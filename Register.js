import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await register(form.name, form.email, form.password, form.role);
      navigate(user.role === 'admin' ? '/admin/menu' : '/menu');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <h2>Create <span>Account</span></h2>
      {error && <div className="form-error">{error}</div>}
      <form onSubmit={handle}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={form.name} required
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={form.email} required
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="your@email.com" />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={form.password} required minLength={6}
            onChange={e => setForm({ ...form, password: e.target.value })}
            placeholder="Min. 6 characters" />
        </div>
        <div className="form-group">
          <label>Register as</label>
          <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem' }} disabled={loading}>
          {loading ? 'Creating...' : 'Create Account'}
        </button>
      </form>
      <div className="form-footer">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </div>
  );
}
