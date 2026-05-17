import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    device: '',
    problem: '',
    date: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      
      if (result.success) {
        alert('Booking Request Submitted Successfully!');
        setFormData({ name: '', email: '', phone: '', device: '', problem: '', date: '' });
      } else {
        alert('Error: ' + result.message);
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('Failed to connect to the server. Please try again later.');
    }
  };

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '40px' }}
      >
        <h1 className="orbitron neon-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>Book a Service</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Schedule a repair or service for your device. Fast and reliable!
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass"
        style={{ maxWidth: '600px', margin: '0 auto', padding: '40px' }}
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Customer Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="glass"
              style={{ width: '100%', padding: '15px', color: 'var(--text-main)', border: '1px solid var(--glass-border)', outline: 'none', background: 'transparent' }}
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="glass"
              style={{ width: '100%', padding: '15px', color: 'var(--text-main)', border: '1px solid var(--glass-border)', outline: 'none', background: 'transparent' }}
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Phone Number</label>
            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="glass"
              style={{ width: '100%', padding: '15px', color: 'var(--text-main)', border: '1px solid var(--glass-border)', outline: 'none', background: 'transparent' }}
              placeholder="Enter your phone number"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Device Model</label>
            <input 
              type="text" 
              name="device"
              value={formData.device}
              onChange={handleChange}
              required
              className="glass"
              style={{ width: '100%', padding: '15px', color: 'var(--text-main)', border: '1px solid var(--glass-border)', outline: 'none', background: 'transparent' }}
              placeholder="e.g., iPhone 13 or HP Pavilion"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Device Problem</label>
            <textarea 
              name="problem"
              value={formData.problem}
              onChange={handleChange}
              required
              className="glass"
              style={{ width: '100%', padding: '15px', color: 'var(--text-main)', border: '1px solid var(--glass-border)', outline: 'none', background: 'transparent', minHeight: '100px', resize: 'vertical' }}
              placeholder="Describe the issue (e.g., Display broken, battery draining)"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Preferred Date</label>
            <input 
              type="date" 
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="glass"
              style={{ width: '100%', padding: '15px', color: 'var(--text-main)', border: '1px solid var(--glass-border)', outline: 'none', background: 'transparent' }}
            />
          </div>

          <button type="submit" className="neon-button-solid" style={{ marginTop: '10px', fontSize: '1.1rem', padding: '15px' }}>
            Submit Booking Request
          </button>
        </form>
      </motion.div>
    </div>
  );
}
