import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const CATS = ['All', 'Starters', 'Main Course', 'Desserts', 'Beverages'];

const EMOJIS = {
  Starters: '🍱', 'Main Course': '🍛', Desserts: '🍮', Beverages: '🧃'
};

export default function Menu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState('All');
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const c = searchParams.get('cat');
    if (c) setCat(c);
  }, [searchParams]);

  useEffect(() => {
    axios.get('/api/menu').then(r => setItems(r.data)).finally(() => setLoading(false));
  }, []);

  const filtered = cat === 'All' ? items : items.filter(i => i.category === cat);
  const available = filtered.filter(i => i.available);

  const handleAdd = (item) => {
    if (!user) { navigate('/login'); return; }
    addToCart(item);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Our <span>Menu</span></h1>
      </div>
      <div className="filter-tabs">
        {CATS.map(c => (
          <button key={c} className={`tab-btn ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      {loading ? (
        <div className="loader">Loading menu...</div>
      ) : available.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🍽️</div>
          <h3>No items found</h3>
          <p>Try a different category</p>
        </div>
      ) : (
        <div className="cards-grid">
          {available.map(item => (
            <div key={item._id} className="menu-card">
              <div className="menu-card-img">{EMOJIS[item.category] || '🍴'}</div>
              <div className="menu-card-body">
                <div className="menu-card-cat">{item.category}</div>
                <div className="menu-card-name">{item.name}</div>
                <div className="menu-card-desc">{item.description}</div>
                <div className="menu-card-footer">
                  <span className="menu-card-price">₹{item.price}</span>
                  <button className="btn btn-primary btn-sm" onClick={() => handleAdd(item)}>
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
