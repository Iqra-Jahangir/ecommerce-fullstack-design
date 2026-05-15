import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, Shield, MessageSquare, Truck } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../components/styles.css';
import './CartPage.css';

export default function CartPage({cartItems,setCartItems,savedItems,setSavedItems}) {
  const subtotal = cartItems.reduce((a,b)=>a+b.price,0);
  const discount = 60;
  const tax = 14;
  const total = subtotal - discount + tax;

  const updateQty=(id,delta)=>{
    setCartItems(prev=>prev.map(i=>i.id===id?{...i,qty:Math.max(1,i.qty+delta)}:i));
  };
  const removeItem=(id)=>{
    setCartItems(prev=>prev.filter(i=>i.id!==id));
  };

  return (
    <div>
      <Header cartItems={cartItems}/>
      <main style={{background:'#F7F7F7',minHeight:'100vh'}}>
        <div className="cart-wrap">
          <h2 className="cart-title">My cart ({cartItems.length})</h2>
          <div className="cart-layout">
            {/* Cart Items */}
            <div className="cart-items-col">
              {cartItems.map(item=>(
                <div key={item.id} className="cart-item">
                  <div className="ci-img"><img src={item.img} alt={item.name}/></div>
                  <div className="ci-body">
                    <p className="ci-name">{item.name}</p>
                    <p className="ci-meta">Size: {item.size}, Color: {item.color}, Material: {item.material}</p>
                    <p className="ci-seller">Seller: {item.seller}</p>
                    <div className="ci-actions">
                      <button className="ci-remove" onClick={()=>removeItem(item.id)}><Trash2 size={14}/> Remove</button>
                      <button className="ci-save">Save for later</button>
                    </div>
                  </div>
                  <div className="ci-qty-price">
                    <div className="qty-control">
                      <button onClick={()=>updateQty(item.id,-1)}><Minus size={14}/></button>
                      <span>{item.qty}</span>
                      <button onClick={()=>updateQty(item.id,1)}><Plus size={14}/></button>
                    </div>
                    <p className="ci-price">${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}

              {/* Actions */}
              <div className="cart-actions">
                <Link to="/products" className="back-btn"><ArrowLeft size={15}/> Back to shop</Link>
                <button className="remove-all-btn" onClick={()=>setCartItems([])}>Remove all</button>
              </div>

              {/* Perks */}
              <div className="cart-perks">
                {[{icon:<Shield size={20}/>,label:'Secure payment',desc:'Get your items delivered securely and safely'},
                {icon:<MessageSquare size={20}/>,label:'Customer support',desc:'Get help with your orders anytime'},
                {icon:<Truck size={20}/>,label:'Free delivery',desc:'Enjoy free shipping on orders over $100'}].map((p,i)=>(
                  <div key={i} className="perk-item"><div className="perk-icon">{p.icon}</div><div><p className="perk-label">{p.label}</p><p className="perk-desc">{p.desc}</p></div></div>
                ))}
              </div>

              {/* Saved for later */}
              {savedItems.length>0&&(
                <div className="saved-section">
                  <h3 className="saved-title">Saved for later</h3>
                  <div className="saved-grid">
                    {savedItems.map(item=>(
                      <div key={item.id} className="saved-card">
                        <div className="sc-img"><img src={item.img} alt={item.name}/></div>
                        <p className="sc-price">${item.price.toFixed(2)}</p>
                        <p className="sc-name">{item.name}</p>
                        <button className="move-to-cart-btn"><ShoppingCart size={14}/> Move to cart</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="cart-summary">
              <div className="coupon-box">
                <p className="coupon-label">Have a coupon?</p>
                <div className="coupon-row">
                  <input type="text" placeholder="Add coupon" className="coupon-input"/>
                  <button className="coupon-apply">Apply</button>
                </div>
              </div>
              <div className="summary-box">
                <div className="summary-row"><span>Subtotal:</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="summary-row discount"><span>Discount:</span><span>- ${discount.toFixed(2)}</span></div>
                <div className="summary-row tax"><span>Tax:</span><span>+ ${tax.toFixed(2)}</span></div>
                <div className="summary-row total"><span>Total:</span><span>${total.toFixed(2)}</span></div>
                <button className="checkout-btn">Checkout</button>
                  <div className="payment-icons flex gap-4 mt-4">
  <img src="/images/image 21.png"alt="Visa"className="pay-icon h-8 w-auto"/>
  <img src="/images/logo4.png"alt="Mastercard"className="pay-icon h-8 w-auto"/>
  <img src="/images/logo3.png"alt="PayPal"className="pay-icon h-8 w-auto"/>
  <img src="/images/logo2.png"alt="Apple Pay"className="pay-icon h-8 w-auto"/>
  <img src="/images/logo.png"alt="Google Pay"className="pay-icon h-8 w-auto"/>
               </div>
              </div>
            </div>
          </div>

          {/* Promo Banner */}
          <div className="promo-strip" style={{marginTop:24}}>
            <div><h4>Super discount on more than 100 USD</h4><p>Have you ever wanted to get more products than you know what to do with?</p></div>
            <button className="shop-now-btn">Shop now</button>
          </div>
        </div>
      </main>
      <Footer/>
    </div>
  );
}

