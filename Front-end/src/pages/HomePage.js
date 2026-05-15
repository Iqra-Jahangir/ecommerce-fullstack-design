import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../components/styles.css';
import './HomePage.css';
import { getProducts } from '../api/products';

const sidebar = [
  { label: 'Clothes and wear', category: 'Clothing' },
  { label: 'Home & Kitchen', category: 'Home' },
  { label: 'Computer and tech', category: 'Electronics' },
  { label: 'Sports and outdoor', category: 'Sports' },
  { label: 'Laptops', category: 'Laptops' },
  { label: 'Cameras', category: 'Cameras' },
  { label: 'Phones', category: 'Phones' },
  { label: 'Accessories', category: 'Accessories' },
  { label: 'More categories', category: 'All' },
];

const deals = [
  { name: 'Smart watches', pct: '25%', img: '/images/image 35.png', category: 'Electronics' },
  { name: 'Laptops', pct: '15%', img: '/images/7.png', category: 'Laptops' },
  { name: 'GoPro cameras', pct: '40%', img: '/images/6.png', category: 'Cameras' },
  { name: 'Headphones', pct: '25%', img: '/images/image 86.png', category: 'Electronics' },
  { name: 'Canon cameras', pct: '25%', img: '/images/image 23.png', category: 'Cameras' },
];

// Each item has category + search so clicking routes to correct filtered list
const homeOutdoor = [
  { name: 'Soft chairs', price: 'From USD 30', img: '/images/rasm.png', category: 'Home', search: 'Soft' },
  { name: 'Sofa & chair', price: 'From USD 60', img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=120&h=120&fit=crop', category: 'Home', search: 'Sofa' },
  { name: 'Kitchen dishes', price: 'From USD 19', img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=120&h=120&fit=crop', category: 'Home', search: 'Kitchen Dish' },
  { name: 'Smart watches', price: 'From USD 25', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&h=120&fit=crop', category: 'Electronics', search: 'Smartwatch' },
  { name: 'Kitchen mixer', price: 'From USD 120', img: '../images/image 88.png', category: 'Home', search: 'Mixer' },
  { name: 'Blenders', price: 'From USD 129', img: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=120&h=120&fit=crop', category: 'Home', search: 'Blender' },
  { name: 'Home appliance', price: 'From USD 60', img: '/images/10.png', category: 'Home', search: '' },
  { name: 'Coffee maker', price: 'From USD 100', img: '/images/8.png', category: 'Home', search: 'Coffee' },
];

const electronics = [
  { name: 'Smart watches', price: 'From USD 19', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&h=120&fit=crop', category: 'Electronics', search: 'Smartwatch' },
  { name: 'Cameras', price: 'From USD 89', img: 'images/6.png', category: 'Cameras', search: '' },
  { name: 'Headphones', price: 'From USD 10', img: 'images/image 86.png', category: 'Electronics', search: 'Headphones' },
  { name: 'Smart watches', price: 'From USD 90', img: '/images/image 35.png', category: 'Electronics', search: 'Smartwatch' },
  { name: 'Gaming headset', price: 'From USD 35', img: '/images/image 29.png', category: 'Electronics', search: 'Gaming' },
  { name: 'Laptops & PC', price: 'From USD 340', img: '/images/7.png', category: 'Laptops', search: '' },
  { name: 'Smartphones', price: 'From USD 19', img: '/images/image 23.png', category: 'Phones', search: '' },
  { name: 'Electric kettle', price: 'From USD 240', img: '/images/10.png', category: 'Home', search: 'Kettle' },
];

const services = [
  { label: 'Source from Industry Hubs', icon: '/images/search.png', img: '/images/image 108.png' },
  { label: 'Customize Your Products', icon: '/images/inventory_2.png', img: '/images/Mask group.png' },
  { label: 'Fast, reliable shipping by ocean or air', icon: '/images/send.png', img: '/images/image 108.png' },
  { label: 'Product monitoring and inspection', icon: '/images/security.png', img: '/images/image 107.png' },
];

const suppliers = [
  { c: 'Arabic Emirates', u: 'shopname.ae', img: '/images/AE@2x.png' },
  { c: 'Australia', u: 'shopname.ae', img: '/images/icon.png' },
  { c: 'United States', u: 'shopname.ae', img: '/images/US@2x.png' },
  { c: 'Russia', u: 'shopname.ru', img: '/images/RU@2x.png' },
  { c: 'Italy', u: 'shopname.it', img: '/images/IT@2x.png' },
  { c: 'Denmark', u: 'denmark.com.dk', img: '/images/DK@2x.png' },
  { c: 'France', u: 'shopname.com.fr', img: '/images/FR@2x.png' },
  { c: 'Arabic Emirates', u: 'shopname.ae', img: '/images/AE@2x.png' },
  { c: 'China', u: 'shopname.ae', img: '/images/CN@2x.png' },
  { c: 'United Kingdom', u: 'shopname.co.uk', img: '/images/GB@2x.png' },
];

function Countdown() {
  const [t, setT] = useState({ d: 4, h: 13, m: 34, s: 56 });
  useEffect(() => {
    const i = setInterval(() => setT(p => {
      let { d, h, m, s } = p;
      s--; if (s < 0) { s = 59; m--; }
      if (m < 0) { m = 59; h--; }
      if (h < 0) { h = 23; d--; }
      if (d < 0) d = 0;
      return { d, h, m, s };
    }), 1000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="countdown">
      {[{ v: t.d, l: 'Days' }, { v: t.h, l: 'Hour' }, { v: t.m, l: 'Min' }, { v: t.s, l: 'Sec' }].map((x, i) => (
        <div key={i} className="cd-box">
          <span className="cd-num">{String(x.v).padStart(2, '0')}</span>
          <span className="cd-lbl">{x.l}</span>
        </div>
      ))}
    </div>
  );
}

// Build the URL for a mini card
function miniCardUrl(item) {
  const base = `/products?category=${item.category}`;
  return item.search ? `${base}&search=${encodeURIComponent(item.search)}` : base;
}

export default function HomePage({ cartItems }) {
  const navigate = useNavigate();
  const [recommendedProducts, setRecommendedProducts] = useState([]);

  useEffect(() => {
    getProducts().then(data => setRecommendedProducts(data.slice(0, 10)));
  }, []);

  return (
    <div>
      <Header cartItems={cartItems} />
      <main style={{ background: '#F7F7F7', minHeight: '100vh' }}>

        {/* HERO */}
        <section className="hero-section">
          <div className="hero-inner page-wrap">
            <div className="hero-sidebar">
              {sidebar.map((s, i) => (
                <Link to={`/products?category=${s.category}`} key={i} className="sb-cat">
                  {s.label}<ChevronRight size={13} />
                </Link>
              ))}
            </div>
            <div className="hero-banner">
              <div className="banner-content">
                <p className="banner-sub">Latest trending</p>
                <h1 className="banner-h1">Electronic<br />items</h1>
                <button className="banner-btn" onClick={() => navigate('/products')}>Learn more</button>
              </div>
              <img src="images/home page.png" alt="Electronics" className="banner-img" />
            </div>
            <div className="hero-right">
              <div className="user-card">
                <div className="user-avatar">👤</div>
                <div>
                  <p className="hi-text">Hi, user</p>
                  <p className="started-text">let's get started</p>
                </div>
                <div className="user-btns">
                  <button className="join-btn" onClick={() => navigate('/products')}>Join now</button>
                  <button className="login-btn-sm" onClick={() => navigate('/login')}>Log in</button>
                </div>
              </div>
              <div className="promo-orange"><p>Get US $10 off</p><small>with a new supplier</small></div>
              <div className="promo-blue"><p>Send quotes with</p><small>supplier preferences</small></div>
            </div>
          </div>
        </section>

        {/* DEALS */}
        <div className="deals-card">
          <div className="deals-header">
            <div className="deals-left">
              <div>
                <p className="deals-title">Deals and offers</p>
                <p className="deals-sub">Hygiene equipments</p>
              </div>
              <Countdown />
            </div>
            <div className="deals-row">
              {deals.map((d, i) => (
                <Link to={`/products?category=${d.category}`} key={i} className="deal-item">
                  <div className="deal-img"><img src={d.img} alt={d.name} /></div>
                  <p className="deal-name">{d.name}</p>
                  <span className="deal-badge">-{d.pct}%</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* HOME & OUTDOOR */}
        <section className="section-block page-wrap">
          <div className="cat-section-card">
            <div className="cat-banner outdoor-bg">
              <h3>Home and<br />outdoor</h3>
              <button onClick={() => navigate('/products?category=Home')}>Source now</button>
            </div>
            <div className="cat-products-grid">
              {homeOutdoor.map((p, i) => (
                <Link to={miniCardUrl(p)} key={i} className="mini-card">
                  <div className="mini-img"><img src={p.img} alt={p.name} /></div>
                  <div>
                    <p className="mini-name">{p.name}</p>
                    <p className="mini-price">{p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ELECTRONICS */}
        <section className="section-block page-wrap">
          <div className="cat-section-card">
            <div className="cat-banner electronics-bg">
              <h3>Consumer<br />electronics and<br />gadgets</h3>
              <button onClick={() => navigate('/products?category=Electronics')}>Source now</button>
            </div>
            <div className="cat-products-grid">
              {electronics.map((p, i) => (
                <Link to={miniCardUrl(p)} key={i} className="mini-card">
                  <div className="mini-img"><img src={p.img} alt={p.name} /></div>
                  <div>
                    <p className="mini-name">{p.name}</p>
                    <p className="mini-price">{p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* QUOTE BANNER */}
        <section className="section-block page-wrap">
          <div className="quote-banner">
            <div className="quote-left">
              <h2>An easy way to send requests to all suppliers</h2>
              <p>Get multiple quotes from different suppliers, compare prices and delivery times.</p>
            </div>
            <div className="quote-form-box">
              <h4>Send quote to suppliers</h4>
              <input type="text" placeholder="What item you need?" className="qf-input" />
              <textarea placeholder="Type more details" className="qf-input" rows={4} style={{ resize: 'none' }} />
              <div className="qf-row">
                <input type="number" placeholder="Quantity" className="qf-qty" />
                <select className="qf-unit"><option>Pcs</option><option>Kg</option><option>Sets</option></select>
              </div>
              <button className="btn-blue" style={{ width: '100%', borderRadius: 6, padding: '11px 0' }}>Send inquiry</button>
            </div>
          </div>
        </section>

        <section className="section-block page-wrap">
          <h3 className="section-h">Recommended items</h3>
          <div className="rec-grid">
            {recommendedProducts.map((p, i) => (
              <Link to={`/product/${p._id}`} key={i} className="rec-card">
                <div className="rec-img">
                  <img src={p.image} alt={p.name} />
                </div>
                <p className="rec-price">${p.price.toFixed(2)}</p>
                <p className="rec-name">{p.name}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section className="section-block page-wrap">
          <h3 className="section-h">Our extra services</h3>
          <div className="srv-grid">
            {services.map((s, i) => (
              <div key={i} className="srv-card">
                <div className="srv-img-wrap">
                  <img src={s.img} alt={s.label} />
                  <div className="srv-overlay">
                    <span className="srv-icon"><img src={s.icon} alt="" /></span>
                  </div>
                </div>
                <p className="srv-label">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SUPPLIERS */}
        <section className="section-block page-wrap">
          <h3 className="section-h">Suppliers by region</h3>
          <div className="sup-grid">
            {suppliers.map((s, i) => (
              <div key={i} className="sup-card">
                <img src={s.img} alt={s.c} className="sup-flag-img" />
                <div>
                  <p className="sup-country">{s.c}</p>
                  <p className="sup-url">{s.u}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}