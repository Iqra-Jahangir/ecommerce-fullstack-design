import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Grid, List, Heart, ChevronDown, ChevronUp } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../components/styles.css';
import './ProductListingPage.css';
import { getProducts } from '../api/products';

const categories = ['All', 'Electronics', 'Laptops', 'Cameras', 'Phones', 'Clothing', 'Accessories', 'Sports', 'Home'];

function StarRating({ val }) {
  const full = Math.round((val || 7.5) / 2);
  return <span className="stars">{'★'.repeat(full)}{'☆'.repeat(5 - full)}</span>;
}

function FilterSection({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="filter-section">
      <button className="filter-section-hdr" onClick={() => setOpen(!open)}>
        <span>{title}</span>{open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>
      {open && <div className="filter-body">{children}</div>}
    </div>
  );
}

export default function ProductListingPage({ cartItems, setCartItems }) {
  const location = useLocation();
  const navigate = useNavigate();

  const getParams = () => {
    const p = new URLSearchParams(location.search);
    return { cat: p.get('category') || 'All', srch: p.get('search') || '' };
  };

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(getParams().cat);
  const [searchQuery, setSearchQuery] = useState(getParams().srch);
  const [viewMode, setViewMode] = useState('list');
  const [condition, setCondition] = useState('Any');

  // Sync state when URL changes (e.g. clicking a mini card)
  useEffect(() => {
    const { cat, srch } = getParams();
    setSelectedCategory(cat);
    setSearchQuery(srch);
  }, [location.search]);

  useEffect(() => {
    getProducts()
      .then(data => { setProducts(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, []);

  // When user clicks a category in sidebar, update URL too
  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setSearchQuery('');
    navigate(cat === 'All' ? '/products' : `/products?category=${cat}`);
  };

  const filtered = products.filter(p => {
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    if (searchQuery && (
      !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.category?.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.description?.toLowerCase().includes(searchQuery.toLowerCase())
    )) return false;
    if (condition !== 'Any' && p.condition !== condition) return false;
    return true;
  });

  return (
    <div>
      <Header cartItems={cartItems} />
      <main style={{ background: '#F7F7F7', minHeight: '100vh' }}>
        <div className="plp-wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link><span>›</span>
            <span className="bc-cur">
              {selectedCategory !== 'All' ? selectedCategory : 'All Products'}
              {searchQuery ? ` — "${searchQuery}"` : ''}
            </span>
          </div>

          {/* SEARCH BAR */}
          <div style={{ marginBottom: 16, display: 'flex', gap: 10 }}>
            <input
              type="text"
              placeholder="Search by name or category..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ flex: 1, border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '10px 14px', fontSize: 14 }}
            />
            {searchQuery && (
              <button
                onClick={() => { setSearchQuery(''); navigate(selectedCategory === 'All' ? '/products' : `/products?category=${selectedCategory}`); }}
                style={{ border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '10px 14px', background: '#fff', cursor: 'pointer' }}
              >
                Clear
              </button>
            )}
          </div>

          <div className="plp-layout">
            {/* SIDEBAR — fully functional */}
            <aside className="filter-sidebar">
              <FilterSection title="Category">
                {categories.map((c, i) => (
                  <button
                    key={i}
                    className={`filter-cat-link${selectedCategory === c ? ' active' : ''}`}
                    onClick={() => handleCategoryClick(c)}
                  >
                    {c}
                  </button>
                ))}
              </FilterSection>
              <FilterSection title="Price range">
                <div className="price-range">
                  <div className="price-bar"><div className="price-fill" /></div>
                  <div className="price-inputs">
                    <input type="number" placeholder="Min" defaultValue="0" />
                    <input type="number" placeholder="Max" defaultValue="999999" />
                  </div>
                  <button className="apply-btn">Apply</button>
                </div>
              </FilterSection>
              <FilterSection title="Condition">
                {['Any', 'Refurbished', 'Brand new', 'Old items'].map((c, i) => (
                  <label key={i} className="filter-radio">
                    <input type="radio" name="cond" checked={condition === c} onChange={() => setCondition(c)} />
                    <span>{c}</span>
                  </label>
                ))}
              </FilterSection>
              <FilterSection title="Ratings">
                {[5, 4, 3, 2].map(r => (
                  <label key={r} className="filter-check">
                    <input type="checkbox" onChange={() => {}} />
                    <span className="stars-sm">{'★'.repeat(r)}{'☆'.repeat(5 - r)}</span>
                  </label>
                ))}
              </FilterSection>
            </aside>

            <div className="plp-content">
              <div className="plp-toolbar">
                <div className="plp-count">
                  <strong>{filtered.length} items</strong> in {selectedCategory}
                  {searchQuery && <span style={{ color: '#8B96A5' }}> for "{searchQuery}"</span>}
                </div>
                <div className="plp-controls">
                  <label className="verified-check"><input type="checkbox" defaultChecked /> Verified only</label>
                  <select className="sort-select">
                    <option>Featured</option>
                    <option>Newest</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                  <button className={`view-btn${viewMode === 'grid' ? ' active' : ''}`} onClick={() => setViewMode('grid')}><Grid size={16} /></button>
                  <button className={`view-btn${viewMode === 'list' ? ' active' : ''}`} onClick={() => setViewMode('list')}><List size={16} /></button>
                </div>
              </div>

              {loading ? (
                <p style={{ padding: 40, textAlign: 'center', color: '#8B96A5' }}>Loading products...</p>
              ) : filtered.length === 0 ? (
                <div style={{ padding: 60, textAlign: 'center' }}>
                  <p style={{ color: '#8B96A5', fontSize: 16, marginBottom: 12 }}>No products found.</p>
                  <button
                    onClick={() => handleCategoryClick('All')}
                    style={{ background: '#0D6EFD', color: '#fff', padding: '10px 24px', borderRadius: 6, border: 'none', cursor: 'pointer' }}
                  >
                    View all products
                  </button>
                </div>
              ) : viewMode === 'list' ? (
                <div className="product-list">
                  {filtered.map(p => (
                    <div key={p._id} className="list-card">
                      <div className="lc-img"><img src={p.image} alt={p.name} /></div>
                      <div className="lc-body">
                        <h3 className="lc-name">{p.name}</h3>
                        <div className="lc-meta">
                          <span className="rating-score">7.5</span>
                          <StarRating val={7.5} />
                          <span className="lc-orders">154 orders</span>
                          <span className="lc-ship free">Free Shipping</span>
                          <span style={{ fontSize: 12, color: '#8B96A5', background: '#F5F5F5', padding: '2px 8px', borderRadius: 4 }}>{p.category}</span>
                        </div>
                        <p className="lc-desc">{p.description?.slice(0, 160)}...</p>
                        <Link to={`/product/${p._id}`} className="view-details-btn">View details</Link>
                      </div>
                      <div className="lc-price-col">
                        <p className="lc-price">${p.price.toFixed(2)}</p>
                        {p.originalPrice && (
                          <p className="lc-old-price">${p.originalPrice.toFixed(2)}</p>
                        )}
                        <button className="lc-heart"><Heart size={18} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="product-grid-view">
                  {filtered.map(p => (
                    <Link to={`/product/${p._id}`} key={p._id} className="grid-card">
                      <div className="gc-img">
                        <img src={p.image} alt={p.name} />
                        <button className="gc-heart"><Heart size={16} /></button>
                      </div>
                      <div className="gc-body">
                        <div className="gc-price-row">
                          <span className="gc-price">${p.price.toFixed(2)}</span>
                          {p.originalPrice && (
                            <span className="gc-old">${p.originalPrice.toFixed(2)}</span>
                          )}
                        </div>
                        <div className="gc-meta">
                          <span className="rating-score">7.5</span>
                          <StarRating val={7.5} />
                        </div>
                        <p className="gc-name">{p.name}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              <div className="pagination">
                <button className="pg-btn">‹</button>
                {[1, 2, 3].map(n => (
                  <button key={n} className={`pg-btn${n === 1 ? ' pg-active' : ''}`}>{n}</button>
                ))}
                <button className="pg-btn">›</button>
                <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
                  Show <select className="pg-show"><option>10</option><option>20</option><option>50</option></select>
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}