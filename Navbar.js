import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">🍽️ Express<span>Eats</span></Link>
      <div className="nav-links">
        <Link to="/menu" className={isActive('/menu')}>Menu</Link>
        {user ? (
          <>
            {user.role === 'admin' ? (
              <>
                <Link to="/admin/menu" className={isActive('/admin/menu')}>Manage Menu</Link>
                <Link to="/admin/orders" className={isActive('/admin/orders')}>Orders</Link>
              </>
            ) : (
              <>
                <Link to="/cart" className={`btn nav-cart ${isActive('/cart')}`}>
                  🛒 Cart {count > 0 && `(${count})`}
                </Link>
                <Link to="/orders" className={isActive('/orders')}>My Orders</Link>
              </>
            )}
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className={isActive('/login')}>Login</Link>
            <Link to="/register" className={isActive('/register')}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
