import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/orders/my').then(r => setOrders(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader">Loading your orders...</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>My <span>Orders</span></h1>
      </div>
      {orders.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">📦</div>
          <h3>No orders yet</h3>
          <p>Your order history will appear here</p>
        </div>
      ) : (
        orders.map(order => (
          <div key={order._id} className="section-card" style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '0.3rem' }}>
                  {new Date(order.createdAt).toLocaleString()}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>📍 {order.address}</div>
              </div>
              <span className={`status status-${order.status}`}>{order.status}</span>
            </div>
            <div>
              {order.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', fontSize: '0.9rem', borderBottom: '1px solid var(--border)' }}>
                  <span>{item.name} × {item.quantity}</span>
                  <span style={{ color: 'var(--accent)' }}>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.8rem', fontWeight: 700, fontSize: '1rem' }}>
              Total: <span style={{ color: 'var(--accent)', marginLeft: '0.5rem' }}>₹{order.totalAmount}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
