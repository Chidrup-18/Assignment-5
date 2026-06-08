import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, total } = useCart();
  const { user } = useAuth();
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const placeOrder = async () => {
    if (!address.trim()) { setError('Please enter a delivery address'); return; }
    setLoading(true); setError('');
    try {
      await axios.post('/api/orders', {
        items: cart.map(i => ({ menuItem: i._id, name: i.name, price: i.price, quantity: i.quantity })),
        totalAmount: total,
        address
      });
      clearCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="empty">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p style={{ marginBottom: '1.5rem' }}>Add some delicious items from our menu</p>
          <button className="btn btn-primary" onClick={() => navigate('/menu')}>Browse Menu</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Your <span>Cart</span></h1>
        <button className="btn btn-outline btn-sm" onClick={clearCart}>Clear All</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem' }}>
        <div className="section-card">
          {cart.map(item => (
            <div key={item._id} className="cart-item">
              <div>
                <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{item.name}</div>
                <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>₹{item.price} each</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => updateQty(item._id, item.quantity - 1)}>−</button>
                  <span style={{ minWidth: '24px', textAlign: 'center' }}>{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQty(item._id, item.quantity + 1)}>+</button>
                </div>
                <span style={{ color: 'var(--accent)', fontWeight: 700, minWidth: '60px', textAlign: 'right' }}>
                  ₹{item.price * item.quantity}
                </span>
                <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item._id)}>✕</button>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="order-summary">
            <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
            {cart.map(i => (
              <div key={i._id} className="summary-row">
                <span>{i.name} × {i.quantity}</span>
                <span>₹{i.price * i.quantity}</span>
              </div>
            ))}
            <div className="summary-total">
              <span>Total</span>
              <span style={{ color: 'var(--accent)' }}>₹{total}</span>
            </div>
          </div>

          <div className="section-card" style={{ marginTop: '1rem' }}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label>Delivery Address</label>
              <textarea
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Enter your full delivery address..."
                rows={3}
              />
            </div>
            {error && <div className="form-error">{error}</div>}
            <button className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }}
              onClick={placeOrder} disabled={loading}>
              {loading ? 'Placing Order...' : `Place Order — ₹${total}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
