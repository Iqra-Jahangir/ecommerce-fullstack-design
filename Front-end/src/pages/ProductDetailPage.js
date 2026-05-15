import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Heart, Shield, Globe } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../components/styles.css';
import './ProductDetailPage.css';
import { getProduct, getProducts } from '../api/products';

function StarRating({val}) {
  const full = Math.round((val||0) / 2);
  return <span className="stars">{'★'.repeat(full)}{'☆'.repeat(5-full)}</span>;
}

export default function ProductDetailPage({cartItems, setCartItems}) {
  const {id} = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [youMayLike, setYouMayLike] = useState([]);
  const [activeThumb, setActiveThumb] = useState(0);
  const [activeTab, setActiveTab] = useState('Description');
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState(0);

  useEffect(() => {
    setLoading(true);
    setActiveThumb(0);
    setSelectedTier(0);
    getProduct(id)
      .then(data => { setProduct(data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
    getProducts()
      .then(data => {
        // filter out current product, use rest for related and you may like
        const others = data.filter(p => p._id !== id);
        setRelatedProducts(others.slice(0, 6));
        setYouMayLike(others.slice(0, 5));
      });
  }, [id]);

  const addToCart = () => {
    if (!product) return;
    setCartItems(prev => [...prev, {
      id: product._id, name: product.name, size: 'medium', color: 'blue',
      material: product.material || 'N/A', seller: 'Guanjoi Trading LLC',
      qty: 1, price: product.price, img: product.image
    }]);
    navigate('/cart');
  };

  if (loading) return <div style={{padding:60,textAlign:'center',color:'#8B96A5'}}>Loading product...</div>;
  if (!product) return <div style={{padding:60,textAlign:'center',color:'#FA3434'}}>Product not found.</div>;

  const thumbImgs = [product.image, product.image, product.image, product.image, product.image];

  // Price tiers based on product price
  const basePrice = product.originalPrice || product.price;
  const tiers = [
    { price: product.price, range: '1 pc' },
    { price: (basePrice * 0.9).toFixed(2), range: '50-100 pcs' },
    { price: (basePrice * 0.8).toFixed(2), range: '100+ pcs' },
  ];

  return (
    <div>
      <Header cartItems={cartItems}/>
      <main style={{background:'#F7F7F7', minHeight:'100vh'}}>
        <div className="pdp-wrap">
          <div className="breadcrumb">
            <Link to="/">Home</Link><span>›</span>
            <Link to="/products">Products</Link><span>›</span>
            <Link to={`/products?category=${product.category}`}>{product.category}</Link><span>›</span>
            <span className="bc-cur">{product.name}</span>
          </div>

          <div className="pdp-main">
            {/* GALLERY */}
            <div className="pdp-gallery">
              <div className="pdp-main-img">
                <img src={thumbImgs[activeThumb]} alt={product.name}/>
              </div>
              <div className="pdp-thumbs">
                {thumbImgs.map((t, i) => (
                  <button key={i} className={`thumb${activeThumb===i?' active':''}`} onClick={()=>setActiveThumb(i)}>
                    <img src={t} alt=""/>
                  </button>
                ))}
              </div>
            </div>

            {/* DETAILS */}
            <div className="pdp-details">
              <p className="pdp-stock" style={{color: product.stock > 0 ? '#00B517' : '#FA3434'}}>
                {product.stock > 0 ? `✅ In stock (${product.stock})` : '❌ Out of stock'}
              </p>
              <h1 className="pdp-title">{product.name}</h1>
              {product.originalPrice && (
                <div style={{display:'flex', alignItems:'center', gap:10}}>
                  <span style={{background:'#FA3434', color:'#fff', fontSize:12, fontWeight:700, padding:'3px 10px', borderRadius:4}}>
                    SALE -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                  <span style={{fontSize:14, color:'#8B96A5', textDecoration:'line-through'}}>
                    ${product.originalPrice.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="pdp-meta">
                <span className="rating-score">7.5</span>
                <StarRating val={7.5}/>
                <span className="pdp-reviews">💬 32 reviews</span>
                <span className="pdp-sold">🛒 154 sold</span>
              </div>

              {/* Clickable price tiers */}
              <div className="price-tiers">
                {tiers.map((tier, i) => (
                  <div
                    key={i}
                    className={`tier${selectedTier===i?' active-tier':''}`}
                    onClick={()=>setSelectedTier(i)}
                    style={{cursor:'pointer'}}
                  >
                    <span className="tier-price">${tier.price}</span>
                    <span className="tier-range">{tier.range}</span>
                  </div>
                ))}
              </div>

              <table className="spec-table">
                <tbody>
                  <tr><td>Category:</td><td>{product.category}</td></tr>
                  <tr><td>Material:</td><td>{product.material || 'N/A'}</td></tr>
                  <tr><td>Stock:</td><td>{product.stock} units</td></tr>
                  <tr><td>Protection:</td><td>Refund Policy</td></tr>
                  <tr><td>Warranty:</td><td>2 years full warranty</td></tr>
                </tbody>
              </table>
            </div>

            {/* SELLER */}
            <div className="pdp-seller">
              <div className="seller-top">
                <div className="seller-avatar">R</div>
                <div className="seller-info">
                  <p className="seller-label">Supplier</p>
                  <p className="seller-name">Guanjoi Trading LLC</p>
                </div>
              </div>
              <div className="seller-meta">
                <span>🇩🇪 Germany, Berlin</span>
                <span><Shield size={13}/> Verified Seller</span>
                <span><Globe size={13}/> Worldwide shipping</span>
              </div>
              <button className="send-inquiry-btn" onClick={addToCart}>Add to cart</button>
              <button className="seller-profile-btn">Seller's profile</button>
              <button className="save-later-btn"><Heart size={14}/> Save for later</button>
            </div>
          </div>

          {/* TABS + YOU MAY LIKE */}
          <div className="pdp-tabs-section">
            <div className="pdp-tab-content-wrap">
              <div className="pdp-tabs-main">
                <div className="pdp-tabs">
                  {['Description','Reviews','Shipping','About seller'].map(t => (
                    <button key={t} className={`tab-btn${activeTab===t?' active':''}`} onClick={()=>setActiveTab(t)}>{t}</button>
                  ))}
                </div>
                <div className="tab-content">
                  {activeTab==='Description' && (
                    <div>
                      <p style={{marginBottom:12,lineHeight:1.8,color:'#606060'}}>{product.description}</p>
                      <ul className="features-list">
                        <li>✔ Long-Lasting</li><li>✔ Durability</li>
                        <li>✔ Sustainability</li><li>✔ Eco-Friendly</li>
                      </ul>
                    </div>
                  )}
                  {activeTab!=='Description' && (
                    <p style={{color:'#8B96A5',padding:'20px 0'}}>Content for {activeTab} tab.</p>
                  )}
                </div>
              </div>

              {/* YOU MAY LIKE — now from real backend products */}
              <div className="you-may-like">
                <h4>You may like</h4>
                {youMayLike.map(p => (
                  <Link to={`/product/${p._id}`} key={p._id} className="yml-item">
                    <div className="yml-img"><img src={p.image} alt={p.name}/></div>
                    <div>
                      <p className="yml-name">{p.name}</p>
                      <p className="yml-price">${p.price.toFixed(2)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* RELATED PRODUCTS */}
          <div className="pdp-related">
            <h3 className="section-h">Related products</h3>
            <div className="related-grid">
              {relatedProducts.map(p => (
                <Link to={`/product/${p._id}`} key={p._id} className="related-card">
                  <div className="rc-img"><img src={p.image} alt={p.name}/></div>
                  <p className="rc-name">{p.name}</p>
                  <p className="rc-price">${p.price}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="promo-strip">
            <div>
              <h4>Super discount on more than 100 USD</h4>
              <p>Have you ever wanted more fine quality products than you know what to do with?</p>
            </div>
            <button className="shop-now-btn" onClick={()=>navigate('/products')}>Shop now</button>
          </div>
        </div>
      </main>
      <Footer/>
    </div>
  );
}