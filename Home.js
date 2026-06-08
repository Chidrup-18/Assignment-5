import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      <div className="hero">
        <h1>Delicious Food,<br /><span>Delivered Fast</span></h1>
        <p>Browse our curated menu and get your favourite meals at your doorstep.</p>
        <div className="hero-btns">
          <Link to="/menu" className="btn btn-primary" style={{ fontSize: '1rem', padding: '0.7rem 2rem' }}>
            Explore Menu
          </Link>
          {!user && (
            <Link to="/register" className="btn btn-outline" style={{ fontSize: '1rem', padding: '0.7rem 2rem' }}>
              Get Started
            </Link>
          )}
        </div>
      </div>

      <div className="page" style={{ paddingTop: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
          {[
            { icon: '🍱', label: 'Starters', desc: 'Crispy & light bites' },
            { icon: '🍛', label: 'Main Course', desc: 'Hearty full meals' },
            { icon: '🍮', label: 'Desserts', desc: 'Sweet endings' },
            { icon: '🧃', label: 'Beverages', desc: 'Refreshing drinks' },
          ].map(c => (
            <Link to={`/menu?cat=${c.label}`} key={c.label}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '1.5rem',
                textAlign: 'center',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{c.icon}</div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, marginBottom: '0.3rem' }}>{c.label}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{c.desc}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
