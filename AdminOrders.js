import React, { useEffect, useState } from 'react';
import axios from 'axios';

const STATUSES = ['Pending', 'Confirmed', 'Preparing', 'Delivered'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = () => {
    axios.get('/api/orders/all').then(r => setOrders(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    await axios.put(`/api/orders/${id}/status`, { status });
    fetchOrders();
  };

  if (loading) return <div className="loader">Loading orders...</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>All <span>Orders</span></h1>
        <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{orders.length} total</span>
      </div>

      {orders.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">📦</div>
          <h3>No orders yet</h3>
        </div>
      ) : (
        <div className="section-card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Address</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{order.customer?.name || 'Unknown'}</div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{order.customer?.email}</div>
                    </td>
                    <td>
                      {order.items.map((i, idx) => (
                        <div key={idx} style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                          {i.name} ×{i.quantity}
                        </div>
                      ))}
                    </td>
                    <td style={{ color: 'var(--accent)', fontWeight: 700 }}>₹{order.totalAmount}</td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--muted)', maxWidth: '140px' }}>{order.address}</td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <select
                        value={order.status}
                        onChange={e => updateStatus(order._id, e.target.value)}
                        style={{
                          background: 'var(--surface2)',
                          border: '1px solid var(--border)',
                          borderRadius: '6px',
                          color: 'var(--text)',
                          padding: '0.3rem 0.5rem',
                          fontSize: '0.82rem',
                          fontFamily: 'DM Sans, sans-serif',
                          cursor: 'pointer',
                        }}
                      >
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
