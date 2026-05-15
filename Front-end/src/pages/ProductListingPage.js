import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Grid, List, Heart, ChevronDown, ChevronUp } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../components/styles.css';
import './ProductListingPage.css';
import { getProducts } from '../api/products';

const ITEMS_PER_PAGE = 10;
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
  const navigate  = useNavigate();

  const getParams = () => {
    const p = new URLSearchParams(location.search);
    return { cat: p.get('category') || 'All', srch: p.get('search') || '' };
  };

  const [products,         setProducts]         = useState([]);
  const [loading,          setLoading]          = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(getParams().cat);
  const [searchQuery,      setSearchQuery]      = useState(getParams().srch);
  const [viewMode,         setViewMode]         = useState('list');
  const [condition,        setCondition]        = useState('Any');
  const [sortOrder,        setSortOrder]        = useState('Featured');
  const [currentPage,      setCurrentPage]      = useState(1);
  const [minPrice,         setMinPrice]         = useState('');
  const [maxPrice,         setMaxPrice]         = useState('');
  const [appliedMin,       setAppliedMin]       = useState(null);
  const [appliedMax,       setAppliedMax]       = useState(null);

  // Sync with URL changes
  useEffect(() => {
    const { cat, srch } = getParams();
    setSelectedCategory(cat);
    setSearchQuery(srch);
    setCurrentPage(1);
  }, [location.search]);

  useEffect(() => {
    getProducts()
      .then(data => { setProducts(data); setLoading(false); })
      .catch(err  => { console.error(err); setLoading(false); });
  }, []);

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setSearchQuery('');
    setCurrentPage(1);
    navigate(cat === 'All' ? '/products' : `/products?category=${cat}`);
  };

  const handleApplyPrice = () => {
    setAppliedMin(minPrice !== '' ? Number(minPrice) : null);
    setAppliedMax(maxPrice !== '' ? Number(maxPrice) : null);
    setCurrentPage(1);
  };

  // 1. FILTER
  const filtered = products.filter(p => {
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    if (searchQuery && (
      !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.category?.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.description?.toLowerCase().includes(searchQuery.toLowerCase())
    )) return false;
    if (condition !== 'Any' && p.condition !== condition) return false;
    if (appliedMin !== null && p.price < appliedMin) return false;
    if (appliedMax !== null && p.price > appliedMax) return false;
    return true;
  });

  // 2. SORT
  const sorted = [...filtered].sort((a, b) => {
    if (sortOrder === 'Price: Low to High') return a.price - b.price;
    if (sortOrder === 'Price: High to Low') return b.price - a.price;
    if (sortOrder === 'Newest') return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    return 0;
  });

  // 3. PAGINATE
  const totalPages = Math.max(1, Math.ceil(sorted.length / ITEMS_PER_PAGE));
  const safePage   = Math.min(currentPage, totalPages);
  const paginated  = sorted.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const goTo = (n) => {
    setCurrentPage(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Build page number list with ellipsis
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1)
    .filter(n => n === 1 || n === totalPages || Math.abs(n - safePage) <= 1)
    .reduce((acc, n, idx, arr) => {
      if (idx > 0 && n - arr[idx - 1] > 1) acc.push('...');
      acc.push(n);
      return acc;
    }, []);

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
              onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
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
            {/* SIDEBAR */}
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
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={e => setMinPrice(e.target.value)}
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={e => setMaxPrice(e.target.value)}
                    />
                  </div>
                  <button className="apply-btn" onClick={handleApplyPrice}>Apply</button>
                </div>
              </FilterSection>

              <FilterSection title="Condition">
                {['Any', 'Refurbished', 'Brand new', 'Old items'].map((c, i) => (
                  <label key={i} className="filter-radio">
                    <input
                      type="radio" name="cond"
                      checked={condition === c}
                      onChange={() => { setCondition(c); setCurrentPage(1); }}
                    />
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
                  <strong>{sorted.length} items</strong> in {selectedCategory}
                  {searchQuery && <span style={{ color: '#8B96A5' }}> for "{searchQuery}"</span>}
                  {(appliedMin !== null || appliedMax !== null) && (
                    <span style={{ color: '#8B96A5' }}>
                      {' '}· ${appliedMin ?? 0} – ${appliedMax ?? '∞'}
                    </span>
                  )}
                </div>
                <div className="plp-controls">
                  <label className="verified-check">
                    <input type="checkbox" defaultChecked /> Verified only
                  </label>
                  <select
                    className="sort-select"
                    value={sortOrder}
                    onChange={e => { setSortOrder(e.target.value); setCurrentPage(1); }}
                  >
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
              ) : sorted.length === 0 ? (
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
                  {paginated.map(p => (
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
                  {paginated.map(p => (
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

              {/* PAGINATION */}
              {sorted.length > 0 && (
                <div className="pagination">
                  <button
                    className="pg-btn"
                    onClick={() => goTo(safePage - 1)}
                    disabled={safePage === 1}
                    style={{ opacity: safePage === 1 ? 0.4 : 1, cursor: safePage === 1 ? 'default' : 'pointer' }}
                  >
                    ‹
                  </button>

                  {pageNumbers.map((n, i) =>
                    n === '...'
                      ? <span key={`e${i}`} style={{ padding: '0 4px', color: '#8B96A5', display: 'flex', alignItems: 'center' }}>…</span>
                      : <button
                          key={n}
                          className={`pg-btn${n === safePage ? ' pg-active' : ''}`}
                          onClick={() => goTo(n)}
                        >
                          {n}
                        </button>
                  )}

                  <button
                    className="pg-btn"
                    onClick={() => goTo(safePage + 1)}
                    disabled={safePage === totalPages}
                    style={{ opacity: safePage === totalPages ? 0.4 : 1, cursor: safePage === totalPages ? 'default' : 'pointer' }}
                  >
                    ›
                  </button>

                  <span style={{ marginLeft: 'auto', color: '#8B96A5', fontSize: 13 }}>
                    Page {safePage} of {totalPages}
                  </span>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}