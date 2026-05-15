import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';

import { Search, ChevronDown, User, MessageSquare, ShoppingCart, Heart, Menu, X, Home, Grid, List, Package
} from 'lucide-react';

const allCategories = [
  { label: 'All Products', category: 'All' },
  { label: 'Electronics', category: 'Electronics' },
  { label: 'Laptops', category: 'Laptops' },
  { label: 'Cameras', category: 'Cameras' },
  { label: 'Phones', category: 'Phones' },
  { label: 'Clothing', category: 'Clothing' },
  { label: 'Accessories', category: 'Accessories' },
  { label: 'Sports', category: 'Sports' },
  { label: 'Home & Kitchen', category: 'Home' },
];

export default function Header({ cartItems = [] }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [query, setQuery] = useState('');

  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const count = cartItems.length;
  const catRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) {
        setCatOpen(false);
      }
    };

    document.addEventListener('mousedown', handler);

    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <>
      {/* DESKTOP */}
      <header className="hdr-desktop">
        <div className="hdr-top">

          <Link to="/" className="logo">
            <span>
              <img src="/images/applogo.png" alt="Brand Logo" />
            </span>
            <strong>Shopora</strong>
          </Link>

          <div className="search-wrap">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search"
            />

            <select>
              <option>All category</option>
              <option>Electronics</option>
              <option>Clothing</option>
            </select>

            <button onClick={handleSearch}>
              Search
            </button>
          </div>

          <div className="hdr-icons">

            {/* AUTH SECTION */}
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="hdr-icon"
                    style={{ color: '#FA8232' }}
                  >
                    <Package size={18} />
                    <span>Admin</span>
                  </Link>
                )}

                <span
                  className="hdr-icon"
                  style={{ cursor: 'pointer' }}
                >
                  <User size={18} />
                  <span>{user.name.split(' ')[0]}</span>
                </span>

                <button
                  className="hdr-icon"
                  onClick={logout}
                  style={{ color: '#FA3434' }}
                >
                  <X size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hdr-icon">
                  <User size={18} />
                  <span>Login</span>
                </Link>

                <Link to="/register" className="hdr-icon">
                  <span>Register</span>
                </Link>
              </>
            )}

            <button className="hdr-icon">
              <MessageSquare size={18} />
              <span>Message</span>
            </button>

            <button className="hdr-icon">
              <Package size={18} />
              <span>Orders</span>
            </button>

            <Link to="/cart" className="hdr-icon cart-icon">
              <ShoppingCart size={18} />
              <span>My cart</span>

              {count > 0 && (
                <em className="badge">{count}</em>
              )}
            </Link>

          </div>
        </div>

        {/* NAVBAR */}
        <nav className="hdr-nav">

          <div className="nav-left">

            {/* ALL CATEGORY DROPDOWN */}
            <div ref={catRef} style={{ position: 'relative' }}>

              <button
                className="all-cats"
                onClick={() => setCatOpen(!catOpen)}
              >
                <Menu size={15} />
                All category
              </button>

              {catOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    background: '#fff',
                    border: '1px solid #E8E8E8',
                    borderRadius: 8,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                    zIndex: 500,
                    minWidth: 220,
                    padding: '8px 0'
                  }}
                >
                  {allCategories.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        navigate(
                          c.category === 'All'
                            ? '/products'
                            : `/products?category=${c.category}`
                        );

                        setCatOpen(false);
                      }}
                      style={{
                        display: 'block',
                        width: '100%',
                        textAlign: 'left',
                        padding: '10px 16px',
                        fontSize: 14,
                        color: '#1C1C1C',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        borderBottom:
                          i < allCategories.length - 1
                            ? '1px solid #F5F5F5'
                            : 'none'
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = '#EEF3FF')
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = 'none')
                      }
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to="/" className="nl">
              Hot offers
            </Link>

            <Link to="/" className="nl">
              Gift boxes
            </Link>

            <Link to="/" className="nl">
              Projects
            </Link>

            <Link to="/" className="nl">
              Menu item
            </Link>

            <span className="nl" style={{ cursor: 'pointer' }}>
              Help <ChevronDown size={13} />
            </span>

          </div>

          <div className="nav-right">

            <span>
              English, USD <ChevronDown size={13} />
            </span>

            <span>
              Ship to 🇩🇪 <ChevronDown size={13} />
            </span>

          </div>
        </nav>
      </header>

      {/* MOBILE */}
      <header className="hdr-mobile">

        <div className="mob-top">

          <Link to="/" className="logo">
            <span className="logo-icon">🛍</span>
            <strong>Shopora</strong>
          </Link>

          <div
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'center'
            }}
          >
            <Link
              to="/cart"
              style={{
                position: 'relative',
                padding: 4,
                color: '#1C1C1C'
              }}
            >
              <ShoppingCart size={22} />

              {count > 0 && (
                <em className="badge mob-badge">
                  {count}
                </em>
              )}
            </Link>

            <button
              style={{ padding: 4 }}
              onClick={() => setSidebarOpen(true)}
            >
              <User size={22} />
            </button>

          </div>
        </div>

        <div className="mob-search">

          <Search size={15} color="#8B96A5" />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search"
          />
        </div>

        <div className="mob-chips">

          {[
            'All',
            'Electronics',
            'Laptops',
            'Cameras',
            'Phones',
            'Clothing'
          ].map((c, i) => (
            <button
              key={i}
              className="chip"
              onClick={() =>
                navigate(
                  c === 'All'
                    ? '/products'
                    : `/products?category=${c}`
                )
              }
            >
              {c}
            </button>
          ))}

        </div>
      </header>

      {/* SIDEBAR */}
      {sidebarOpen && (
        <div
          className="sb-overlay"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="sidebar"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="sb-head">

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12
                }}
              >
                <div className="sb-avatar">
                  <User size={32} />
                </div>

                <span className="sb-title">
                  {user ? user.name : 'Sign in | Register'}
                </span>
              </div>

              <button onClick={() => setSidebarOpen(false)}>
                <X size={20} />
              </button>

            </div>

            {[
              {
                icon: <Home size={18} />,
                label: 'Home',
                to: '/'
              },
              {
                icon: <Grid size={18} />,
                label: 'Categories',
                to: '/products'
              },
              {
                icon: <Heart size={18} />,
                label: 'Favorites',
                to: '/'
              },
              {
                icon: <List size={18} />,
                label: 'My orders',
                to: '/cart'
              }
            ].map((item, i) => (
              <Link
                key={i}
                to={item.to}
                className="sb-link"
                onClick={() => setSidebarOpen(false)}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}

            <hr className="sb-hr" />

            {[
              '🌐 English | USD',
              '🎧 Contact us',
              '🏢 About'
            ].map((t, i) => (
              <button key={i} className="sb-extra">
                {t}
              </button>
            ))}

            <hr className="sb-hr" />

            {[
              'User agreement',
              'Partnership',
              'Privacy policy'
            ].map((t, i) => (
              <a key={i} href="#" className="sb-legal">
                {t}
              </a>
            ))}

          </aside>
        </div>
      )}
    </>
  );
}