import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '60px' }}
      >
        <h1 className="orbitron neon-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>Contact Us</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Have a question or need a repair? Reach out to us today.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
        
        {/* Contact Info Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {[
            { icon: <Phone className="text-primary" size={30} />, title: "Phone Number", detail: "095858 23465" },
            { icon: <Mail className="text-primary" size={30} />, title: "Email Address", detail: "orangeworldgdr@gmail.com" },
            { icon: <Clock className="text-primary" size={30} />, title: "Shop Timings", detail: "Mon - Sat: 10:00 AM - 9:00 PM\nSun: 10:00 AM - 9:00 PM" },
            { icon: <MapPin className="text-primary" size={30} />, title: "Location", detail: <a href="https://maps.app.goo.gl/yiJXEf85g8MNZQEA7" target="_blank" rel="noopener noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>Stat Building, New Bus Stand, Mysore Road, Nilgiris, Gudalur-643211, Tamil Nadu</a> },
            { icon: <Instagram className="text-primary" size={30} />, title: "Instagram", detail: <a href="https://www.instagram.com/orangeworldgdr?igsh=MWRuaXA5NXdxZ3pyOA==" target="_blank" rel="noopener noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>@orangeworldgdr</a> }
          ].map((info, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass"
              style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}
            >
              <div style={{ width: '60px', height: '60px', borderRadius: '10px', background: 'rgba(255, 122, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {info.icon}
              </div>
              <div>
                <h3 className="orbitron" style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{info.title}</h3>
                <p style={{ color: 'var(--text-muted)', whiteSpace: 'pre-line' }}>{info.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Map Embed */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass"
          style={{ padding: '20px', borderRadius: '20px', overflow: 'hidden', minHeight: '400px' }}
        >
          <iframe 
            src="https://maps.google.com/maps?q=Stat%20Building,%20New%20Bus%20Stand,%20Mysore%20Road,%20Nilgiris,%20Gudalur-643211,%20Tamil%20Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0, borderRadius: '10px' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
          ></iframe>
        </motion.div>

      </div>
    </div>
  );
}
