import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../api/products';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../components/styles.css';

const EMPTY = { name: '', price: '', category: '', stock: '', image: '', description: '' };
const CATEGORIES = ['Electronics', 'Laptops', 'Cameras', 'Phones', 'Clothing', 'Accessories', 'Sports', 'Home'];

export default function AdminPanel() {
  const { logout } = useAuth();
  const navigate   = useNavigate();
  const [products, setProducts]   = useState([]);
  const [form, setForm]           = useState(EMPTY);
  const [editing, setEditing]     = useState(null);
  const [loading, setLoading]     = useState(true);
  const [saving, setSaving]       = useState(false);
  const [message, setMessage]     = useState('');
  const [search, setSearch]       = useState('');
  const [showForm, setShowForm]   = useState(false);

  const load = () => getProducts().then(data => { setProducts(data); setLoading(false); });
  useEffect(() => { load(); }, []);

  const flash = (msg) => { setMessage(msg); setTimeout(() => setMessage(''), 3000); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await updateProduct(editing, { ...form, price: Number(form.price), stock: Number(form.stock) });
        flash('Product updated successfully!');
      } else {
        await createProduct({ ...form, price: Number(form.price), stock: Number(form.stock) });
        flash('Product created successfully!');
      }
      setForm(EMPTY); setEditing(null); setShowForm(false); load();
    } catch {
      flash('Error saving product.');
    }
    setSaving(false);
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, price: p.price, category: p.category, stock: p.stock, image: p.image, description: p.description });
    setEditing(p._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await deleteProduct(id);
    flash('Product deleted.');
    load();
  };

  const handleLogout = () => { logout(); navigate('/'); };

  const filtered = products.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header cartItems={[]} />
      <main style={{ background: '#F7F7F7', minHeight: '100vh', padding: 20 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          {/* Top bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 700 }}>Admin Panel</h1>
              <p style={{ color: '#8B96A5', fontSize: 14 }}>Manage your product catalogue</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => { setForm(EMPTY); setEditing(null); setShowForm(!showForm); }}
                style={{ background: '#0D6EFD', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' }}
              >
                {showForm ? 'Cancel' : '+ Add Product'}
              </button>
              <button
                onClick={handleLogout}
                style={{ background: '#fff', color: '#FA3434', border: '1.5px solid #FA3434', borderRadius: 6, padding: '10px 20px', fontWeight: 500, cursor: 'pointer' }}
              >
                Logout
              </button>
            </div>
          </div>

          {/* Flash message */}
          {message && (
            <div style={{ background: '#E6F4EA', border: '1px solid #00B517', borderRadius: 6, padding: '12px 16px', color: '#00B517', fontWeight: 500, marginBottom: 20 }}>
              {message}
            </div>
          )}

          {/* Add / Edit Form */}
          {showForm && (
            <div style={{ background: '#fff', border: '1px solid #E8E8E8', borderRadius: 12, padding: 28, marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>
                {editing ? 'Edit Product' : 'Add New Product'}
              </h2>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  {[
                    { label: 'Product name', key: 'name', type: 'text', placeholder: 'e.g. Wireless Headphones' },
                    { label: 'Price (USD)', key: 'price', type: 'number', placeholder: 'e.g. 49.99' },
                    { label: 'Stock quantity', key: 'stock', type: 'number', placeholder: 'e.g. 20' },
                    { label: 'Image URL', key: 'image', type: 'text', placeholder: 'https://...' },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>{f.label}</label>
                      <input
                        type={f.type} required
                        value={form[f.key]}
                        onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                        placeholder={f.placeholder}
                        style={{ width: '100%', border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '10px 14px', fontSize: 14, boxSizing: 'border-box' }}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>Category</label>
                    <select
                      required
                      value={form.category}
                      onChange={e => setForm({ ...form, category: e.target.value })}
                      style={{ width: '100%', border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '10px 14px', fontSize: 14, background: '#fff', boxSizing: 'border-box' }}
                    >
                      <option value="">Select category</option>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 6 }}>Description</label>
                    <textarea
                      required rows={3}
                      value={form.description}
                      onChange={e => setForm({ ...form, description: e.target.value })}
                      placeholder="Product description..."
                      style={{ width: '100%', border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '10px 14px', fontSize: 14, resize: 'vertical', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                {/* Image preview */}
                {form.image && (
                  <div style={{ marginTop: 16 }}>
                    <p style={{ fontSize: 13, color: '#8B96A5', marginBottom: 8 }}>Image preview:</p>
                    <img src={form.image} alt="preview" style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 8, border: '1px solid #E8E8E8' }} onError={e => e.target.style.display='none'} />
                  </div>
                )}

                <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                  <button
                    type="submit" disabled={saving}
                    style={{ background: '#0D6EFD', color: '#fff', border: 'none', borderRadius: 6, padding: '11px 28px', fontWeight: 600, cursor: 'pointer', opacity: saving ? 0.7 : 1 }}
                  >
                    {saving ? 'Saving...' : editing ? 'Update Product' : 'Add Product'}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setForm(EMPTY); setEditing(null); setShowForm(false); }}
                    style={{ background: '#fff', color: '#1C1C1C', border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '11px 20px', cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Search + Stats */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              {['Total', 'In Stock', 'Categories'].map((label, i) => (
                <div key={label} style={{ background: '#fff', border: '1px solid #E8E8E8', borderRadius: 8, padding: '12px 20px', textAlign: 'center' }}>
                  <p style={{ fontSize: 20, fontWeight: 700, color: '#0D6EFD', margin: 0 }}>
                    {i === 0 ? products.length : i === 1 ? products.filter(p => p.stock > 0).length : [...new Set(products.map(p => p.category))].length}
                  </p>
                  <p style={{ fontSize: 12, color: '#8B96A5', margin: 0 }}>{label}</p>
                </div>
              ))}
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ border: '1.5px solid #DEE2E7', borderRadius: 6, padding: '10px 14px', fontSize: 14, width: 240 }}
            />
          </div>

          {/* Product table */}
          <div style={{ background: '#fff', border: '1px solid #E8E8E8', borderRadius: 12, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F7F7F7', borderBottom: '1px solid #E8E8E8' }}>
                  {['Product', 'Category', 'Price', 'Stock', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: '#8B96A5' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} style={{ padding: 40, textAlign: 'center', color: '#8B96A5' }}>Loading...</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={5} style={{ padding: 40, textAlign: 'center', color: '#8B96A5' }}>No products found.</td></tr>
                ) : filtered.map(p => (
                  <tr key={p._id} style={{ borderBottom: '1px solid #F0F0F0' }}>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <img src={p.image} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6, border: '1px solid #E8E8E8', flexShrink: 0 }} onError={e => e.target.style.display='none'} />
                        <div>
                          <p style={{ fontSize: 14, fontWeight: 500, margin: 0 }}>{p.name}</p>
                          <p style={{ fontSize: 12, color: '#8B96A5', margin: 0 }}>{p.description?.slice(0, 50)}...</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ background: '#EEF3FF', color: '#0D6EFD', fontSize: 12, fontWeight: 500, padding: '3px 10px', borderRadius: 20 }}>{p.category}</span>
                    </td>
                    <td style={{ padding: '12px 16px', fontWeight: 600 }}>${Number(p.price).toFixed(2)}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ color: p.stock > 0 ? '#00B517' : '#FA3434', fontWeight: 500 }}>{p.stock > 0 ? p.stock : 'Out of stock'}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button onClick={() => handleEdit(p)} style={{ background: '#EEF3FF', color: '#0D6EFD', border: 'none', borderRadius: 5, padding: '6px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDelete(p._id)} style={{ background: '#FFF5F5', color: '#FA3434', border: 'none', borderRadius: 5, padding: '6px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}