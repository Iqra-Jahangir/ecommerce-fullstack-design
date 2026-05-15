import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="nl-strip">
        <div className="nl-inner">
          <div><h4>Subscribe on our newsletter</h4><p>Get daily news on upcoming offers from many suppliers all over the world</p></div>
          <div className="nl-form">
            <div className="nl-input"><span>✉</span><input type="email" placeholder="Email"/></div>
            <button className="btn-blue">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="ft-main">
        <div className="ft-brand">
          <div className="logo" style={{marginBottom:12}}><span><img src="/images/applogo.png" alt="Shopora" /></span><strong>Shopora</strong></div>
          <p style={{fontSize:13,color:'#8B96A5',lineHeight:1.6,marginBottom:16}}>Best information about the company goes here.</p>
          <div style={{display:'flex',gap:8}}>
            {[{img:'/images/facebook3.png',alt:'Facebook'},{img:'/images/twitter3.png',alt:'Twitter'},{img:'/images/instagram3.png',alt:'Instagram'},{img:'/images/linkedin3.png',alt:'LinkedIn'},{img:'/images/youtube3.png',alt:'YouTube'}].map((s,i)=><a key={i} href="#" className="soc-link"><img src={s.img} alt={s.alt} /></a>)}
          </div>
        </div>
        {[{h:'About',links:['About Us','Find store','Categories','Blogs']},{h:'Partnership',links:['About Us','Find store','Categories','Blogs']},{h:'Information',links:['Help Center','Money Refund','Shipping','Contact us']},{h:'For users',links:['Login','Register','Settings','My Orders']}].map((col,i)=>(
          <div key={i} className="ft-col">
            <h5>{col.h}</h5>
            {col.links.map((l,j)=><a key={j} href="#">{l}</a>)}
          </div>
        ))}
        <div className="ft-col">
          <h5>Get app</h5>
          {[{img:'/images/apple.png',top:'Download on the',bottom:'App Store'},{img:'/images/playstore.png',top:'Get it on',bottom:'Google Play'}].map((b,i)=>(
            <div key={i} className="app-badge">
              <img src={b.img} alt={b.bottom} />
              <div><small>{b.top}</small><br/><strong>{b.bottom}</strong></div>
            </div>
          ))}
        </div>
      </div>
      <div className="ft-bottom"><span>© 2023 Ecommerce.</span><span>English ▲</span></div>
    </footer>
  );
}
