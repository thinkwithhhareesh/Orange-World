import { motion } from 'framer-motion';
import { Smartphone, Battery, Laptop, MonitorDown, HardDrive, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const servicesList = [
  {
    id: 1,
    title: "Mobile Display Change",
    description: "High-quality screen replacements for all major mobile brands with warranty.",
    icon: <Smartphone size={40} className="text-primary" />
  },
  {
    id: 2,
    title: "Battery Replacement",
    description: "Fast and reliable battery replacement for mobile phones and laptops.",
    icon: <Battery size={40} className="text-primary" />
  },
  {
    id: 3,
    title: "Laptop Service",
    description: "Complete hardware diagnosis, motherboard repair, and cleaning services.",
    icon: <Laptop size={40} className="text-primary" />
  },
  {
    id: 4,
    title: "Software & Windows Install",
    description: "OS Installation, software updates, antivirus setup, and formatting.",
    icon: <MonitorDown size={40} className="text-primary" />
  },
  {
    id: 5,
    title: "Data Recovery",
    description: "Secure data recovery from corrupted hard drives, SSDs, and pendrives.",
    icon: <HardDrive size={40} className="text-primary" />
  },
  {
    id: 6,
    title: "Products & Retail Sales",
    description: "Wide range of helmets, perfumes, toys, gifts, and electronic accessories.",
    icon: <ShoppingBag size={40} className="text-primary" />
  }
];

export default function Services() {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '60px' }}
      >
        <h1 className="orbitron neon-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>Our Services</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Expert repair and maintenance for your essential tech devices. Fast, reliable, and trusted.
        </p>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px'
      }}>
        {servicesList.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass"
            style={{
              padding: '30px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '15px',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'rgba(255, 122, 0, 0.1)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: '10px'
            }}>
              {service.icon}
            </div>
            <h3 className="orbitron" style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>{service.title}</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{service.description}</p>
            <Link to="/booking" className="neon-button" style={{ marginTop: 'auto', padding: '8px 20px', fontSize: '0.9rem', textDecoration: 'none' }}>
              Book Now
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
