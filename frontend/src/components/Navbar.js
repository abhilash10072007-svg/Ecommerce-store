import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-blue-200">
          🛍️ E-Commerce Store
        </Link>
        <div className="flex gap-6 items-center">
          <Link to="/cart" className="hover:text-blue-200">
            🛒 Cart ({getCartCount()})
          </Link>
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="hover:text-blue-200">📊 Admin</Link>
              )}
              <Link to="/orders" className="hover:text-blue-200">📦 Orders</Link>
              <span className="text-blue-200">👋 {user.name}</span>
              <button onClick={logout} className="hover:text-blue-200">🚪 Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200">🔑 Login</Link>
              <Link to="/register" className="hover:text-blue-200">📝 Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
