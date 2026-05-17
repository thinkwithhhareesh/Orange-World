import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Smartphone, Laptop, ShoppingBag, ArrowRight, Star } from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="neon-text"
            style={{ fontSize: '4rem', marginBottom: '20px', lineHeight: '1.2' }}
          >
            Smart Tech Sales & Service
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}
          >
            Fast & Trusted Mobile & Laptop Service in Gudalur. We bring your devices back to life!
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}
          >
            <Link to="/booking">
              <button className="neon-button-solid">Book Service</button>
            </Link>
            <Link to="/products">
              <button className="neon-button">Explore Products</button>
            </Link>
          </motion.div>
        </div>
        
        {/* Background Decorative Element */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(255,122,0,0.15) 0%, rgba(0,0,0,0) 70%)', zIndex: 1, pointerEvents: 'none' }}></div>
      </section>

      {/* Services Section */}
      <section className="container">
        <h2 className="orbitron" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '50px' }}>Our Services</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          
          <motion.div whileHover={{ y: -10 }} className="glass" style={{ padding: '40px 30px', textAlign: 'center' }}>
            <div style={{ background: 'rgba(255,122,0,0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 20px', border: '1px solid var(--primary)' }}>
              <Smartphone size={40} color="var(--primary)" />
            </div>
            <h3 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>Mobile Repair</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Display change, battery replacement, software updates, and hardware fixes.</p>
            <Link to="/services" style={{ color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontWeight: 'bold' }}>
              Learn more <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div whileHover={{ y: -10 }} className="glass" style={{ padding: '40px 30px', textAlign: 'center' }}>
            <div style={{ background: 'rgba(255,122,0,0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 20px', border: '1px solid var(--primary)' }}>
              <Laptop size={40} color="var(--primary)" />
            </div>
            <h3 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>Laptop Repair</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Windows installation, data recovery, hardware service, and upgrades.</p>
            <Link to="/services" style={{ color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontWeight: 'bold' }}>
              Learn more <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div whileHover={{ y: -10 }} className="glass" style={{ padding: '40px 30px', textAlign: 'center' }}>
            <div style={{ background: 'rgba(255,122,0,0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 20px', border: '1px solid var(--primary)' }}>
              <ShoppingBag size={40} color="var(--primary)" />
            </div>
            <h3 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>Products & Sales</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Helmets, perfumes, toys, mobile accessories, and electronic gadgets available.</p>
            <Link to="/products" style={{ color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontWeight: 'bold' }}>
              Learn more <ArrowRight size={16} />
            </Link>
          </motion.div>

        </div>
      </section>

      {/* Offers Section */}
      <section style={{ background: 'linear-gradient(90deg, rgba(245,124,0,0.1) 0%, rgba(255,77,109,0.1) 100%)', borderTop: '1px solid var(--primary)', borderBottom: '1px solid var(--primary)' }}>
        <div className="container" style={{ textAlign: 'center', padding: '60px 0' }}>
          <h2 className="neon-text orbitron" style={{ fontSize: '3rem', marginBottom: '20px' }}>🔥 20% OFF</h2>
          <p style={{ fontSize: '1.5rem', marginBottom: '30px' }}>On Mobile Display Change & Laptop Formatting!</p>
          <Link to="/booking">
            <button className="neon-button-solid">Claim Offer Now</button>
          </Link>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="container">
        <h2 className="orbitron" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '50px' }}>Customer Reviews</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {[
            { name: "Ramesh Kumar", text: "The best shop for your electronic items, good customer service", rating: 5 },
            { name: "Arunkumar", text: "Easy access, good service. Fixed my phone display very fast.", rating: 5 },
            { name: "Shanuf Shanu", text: "Gud shop, All kind of recharges and services available.", rating: 4 }
          ].map((review, i) => (
            <div key={i} className="glass" style={{ padding: '30px' }}>
              <div style={{ display: 'flex', color: 'var(--primary)', marginBottom: '15px' }}>
                {[...Array(review.rating)].map((_, j) => <Star key={j} size={18} fill="var(--primary)" />)}
              </div>
              <p style={{ fontStyle: 'italic', marginBottom: '20px', lineHeight: '1.6' }}>"{review.text}"</p>
              <h4 style={{ color: 'var(--primary)' }}>- {review.name}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
