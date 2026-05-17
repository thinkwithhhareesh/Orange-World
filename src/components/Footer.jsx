import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-card)', padding: '60px 0 20px', borderTop: '1px solid rgba(0,0,0,0.1)', marginTop: '60px' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
        
        <div>
          <div style={{ marginBottom: '20px', marginLeft: '-15px' }}>
            <Logo />
          </div>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Fast & Trusted Mobile & Laptop Service. Your one-stop shop for smart tech sales and premium service.
          </p>
        </div>

        <div>
          <h4 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Quick Links</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Link to="/services" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Services</Link>
            <Link to="/products" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Products</Link>
            <Link to="/booking" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Book a Repair</Link>
          </div>
        </div>

        <div>
          <h4 style={{ marginBottom: '20px', color: 'var(--primary)' }}>Contact Us</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Phone size={18} color="var(--primary)" />
              <span>095858 23465</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Mail size={18} color="var(--primary)" />
              <span>orangeworldgdr@gmail.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
              <MapPin size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '5px' }} />
              <span style={{ lineHeight: '1.5' }}>
                <a href="https://maps.app.goo.gl/yiJXEf85g8MNZQEA7" target="_blank" rel="noopener noreferrer" style={{color: 'inherit', textDecoration: 'none'}}>
                  Stat Building, New Bus Stand,<br />
                  Mysore Road, Nilgiris,<br />
                  Gudalur-643211, Tamil Nadu
                </a>
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Instagram size={18} color="var(--primary)" />
              <a href="https://www.instagram.com/orangeworldgdr?igsh=MWRuaXA5NXdxZ3pyOA==" target="_blank" rel="noopener noreferrer" style={{color: 'inherit', textDecoration: 'none'}}>
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', color: 'var(--text-muted)', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '20px', fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} Orange World. All rights reserved.
      </div>
    </footer>
  );
}
