const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const getProducts   = () => fetch(`${BASE}/products`).then(r => r.json());
export const getProduct    = (id) => fetch(`${BASE}/products/${id}`).then(r => r.json());
export const createProduct = (data) => fetch(`${BASE}/products`, { method:'POST', headers: authHeaders(), body: JSON.stringify(data) }).then(r => r.json());
export const updateProduct = (id, data) => fetch(`${BASE}/products/${id}`, { method:'PUT', headers: authHeaders(), body: JSON.stringify(data) }).then(r => r.json());
export const deleteProduct = (id) => fetch(`${BASE}/products/${id}`, { method:'DELETE', headers: authHeaders() }).then(r => r.json());
export const loginUser     = (data) => fetch(`${BASE}/auth/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) }).then(r => r.json());
export const registerUser  = (data) => fetch(`${BASE}/auth/register`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) }).then(r => r.json());