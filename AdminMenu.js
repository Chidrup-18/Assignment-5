import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CATS = ['Starters', 'Main Course', 'Desserts', 'Beverages'];
const EMPTY_FORM = { name: '', description: '', price: '', category: 'Starters', available: true };

export default function AdminMenu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchMenu = () => {
    axios.get('/api/menu').then(r => setItems(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchMenu(); }, []);

  const openAdd = () => { setEditItem(null); setForm(EMPTY_FORM); setError(''); setShowModal(true); };
  const openEdit = (item) => {
    setEditItem(item);
    setForm({ name: item.name, description: item.description, price: item.price, category: item.category, available: item.available });
    setError('');
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true); setError('');
    try {
      if (editItem) {
        await axios.put(`/api/menu/${editItem._id}`, { ...form, price: Number(form.price) });
      } else {
        await axios.post('/api/menu', { ...form, price: Number(form.price) });
      }
      setShowModal(false);
      fetchMenu();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this menu item?')) return;
    await axios.delete(`/api/menu/${id}`);
    fetchMenu();
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Manage <span>Menu</span></h1>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Item</button>
      </div>

      {loading ? (
        <div className="loader">Loading...</div>
      ) : items.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🍽️</div>
          <h3>No menu items yet</h3>
          <p>Add your first item to get started</p>
        </div>
      ) : (
        <div className="section-card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item._id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{item.name}</div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{item.description.slice(0, 50)}…</div>
                    </td>
                    <td>{item.category}</td>
                    <td style={{ color: 'var(--accent)', fontWeight: 700 }}>₹{item.price}</td>
                    <td>
                      <span className={`badge ${item.available ? 'badge-available' : 'badge-unavailable'}`}>
                        {item.available ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(item)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{editItem ? 'Edit' : 'Add'} <span>Menu Item</span></h2>
            {error && <div className="form-error">{error}</div>}
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Name</label>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Item name" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Brief description..." />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input type="number" required min="1" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="0" />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    {CATS.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Availability</label>
                <select value={form.available} onChange={e => setForm({ ...form, available: e.target.value === 'true' })}>
                  <option value="true">Available</option>
                  <option value="false">Unavailable</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : editItem ? 'Update Item' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
