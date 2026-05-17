import { motion } from 'framer-motion';
import { Award, Users, Clock, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '60px' }}
      >
        <h1 className="orbitron neon-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>About Orange World</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8' }}>
          Established in 2015, Orange World has been the trusted destination for mobile and computer sales and service. 
          We believe in providing the highest quality repairs, premium products, and exceptional customer service.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginBottom: '80px' }}>
        {[
          { icon: <Award size={40} />, title: "10+ Years", desc: "Of Industry Experience" },
          { icon: <Users size={40} />, title: "50k+ Happy", desc: "Satisfied Customers" },
          { icon: <ShieldCheck size={40} />, title: "100% Genuine", desc: "Parts & Products" },
          { icon: <Clock size={40} />, title: "Fast Repair", desc: "Same-Day Service" }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass"
            style={{ padding: '30px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}
          >
            <div style={{ color: 'var(--primary)' }}>{item.icon}</div>
            <h3 className="orbitron" style={{ fontSize: '1.5rem' }}>{item.title}</h3>
            <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass"
        style={{ padding: '40px', borderRadius: '20px' }}
      >
        <h2 className="orbitron neon-text" style={{ fontSize: '2.5rem', marginBottom: '30px', textAlign: 'center' }}>Meet Our Experts</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px' }}>
          {[
            { name: "Rahul S.", role: "Senior Mobile Technician", exp: "8 Years Exp" },
            { name: "Karthik M.", role: "Laptop Hardware Specialist", exp: "12 Years Exp" },
            { name: "Arun P.", role: "Software & Data Recovery", exp: "6 Years Exp" }
          ].map((tech, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'var(--glass-border)', margin: '0 auto 15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users size={50} color="var(--primary)" />
              </div>
              <h3 className="orbitron">{tech.name}</h3>
              <p style={{ color: 'var(--primary)', marginBottom: '5px' }}>{tech.role}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{tech.exp}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
