import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Simple Icons
const CloudUploadIcon = () => <svg width="60" height="60" fill="none" stroke="#FF8F00" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 16v-4m0 0l-3 3m3-3l3 3m-9 4h10c2.21 0 4-1.79 4-4s-1.79-4-4-4h-.11C19.37 7.05 16 4.5 12 4.5c-3.5 0-6.53 2.5-7.1 6.01A5.002 5.002 0 005 20h4"/></svg>;
const ClipboardIcon = () => <svg width="60" height="60" fill="none" stroke="#CBD5E0" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>;
const TrashIcon = () => <svg width="16" height="16" fill="none" stroke="#FF4D6D" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>;
const CheckIcon = () => <svg width="16" height="16" fill="none" stroke="#4CAF50" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>;
const CloudIconSmall = () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 16v-4m0 0l-3 3m3-3l3 3m-9 4h10c2.21 0 4-1.79 4-4s-1.79-4-4-4h-.11C19.37 7.05 16 4.5 12 4.5c-3.5 0-6.53 2.5-7.1 6.01A5.002 5.002 0 005 20h4"/></svg>;
const PlusCircleIcon = () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;

export default function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isLoggedIn) {
      fetchBookings();
    }
  }, [isLoggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'Admin' && password === 'Admin') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid username or password');
    }
  };

  const fetchBookings = async () => {
    try {
      setLoadingBookings(true);
      const response = await fetch('http://localhost:5000/api/bookings');
      const result = await response.json();
      if (result.success) {
        setBookings(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleDeleteBooking = async (id) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      try {
        const response = await fetch(`http://localhost:5000/api/bookings/${id}`, { method: 'DELETE' });
        const result = await response.json();
        if (result.success) {
          setBookings(bookings.filter(b => b._id !== id));
        }
      } catch (error) {
        console.error('Error deleting booking:', error);
      }
    }
  };

  const handleCompleteBooking = async (booking) => {
    if (window.confirm("Mark this booking as Completed?")) {
      try {
        const response = await fetch(`http://localhost:5000/api/bookings/${booking._id}/complete`, { method: 'PUT' });
        const result = await response.json();
        
        if (result.success) {
          setBookings(bookings.map(b => b._id === booking._id ? { ...b, status: 'Completed' } : b));
          alert("Saved successfully to the database!");
        } else {
          alert('Failed to save: ' + result.message);
        }
      } catch (error) {
        console.error('Error completing booking:', error);
        alert('WARNING: Database connection failed! The status will NOT be saved. Please make sure your Node server (npm start) is running in the terminal.');
      }
    }
  };

  const handleAutoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    // Hidden default values to bypass schema validation
    formData.append('name', 'Gallery Image');
    formData.append('category', 'Gallery');
    formData.append('price', 0);
    formData.append('stock', 0);
    formData.append('image', file);

    try {
      const response = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();
      if (result.success) {
        alert('Image uploaded successfully! It is now live in the Products gallery.');
      } else {
        alert('Upload failed: ' + result.message);
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to connect to the server');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="container" style={{ paddingTop: '150px', paddingBottom: '80px', minHeight: '80vh', display: 'flex', justifyContent: 'center' }}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass" style={{ padding: '40px', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
          <h2 className="orbitron neon-text" style={{ fontSize: '2rem', marginBottom: '30px' }}>Admin Login</h2>
          {error && <p style={{ color: '#FF4D6D', marginBottom: '20px' }}>{error}</p>}
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required className="glass" style={{ width: '100%', padding: '15px', color: 'var(--text-main)', border: '1px solid var(--glass-border)', outline: 'none', background: 'transparent' }} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="glass" style={{ width: '100%', padding: '15px', color: 'var(--text-main)', border: '1px solid var(--glass-border)', outline: 'none', background: 'transparent' }} />
            <button type="submit" className="neon-button-solid" style={{ marginTop: '10px', padding: '15px' }}>Login</button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F9FAFB', color: '#111111', fontFamily: 'Poppins, sans-serif' }}>
      
      {/* Sidebar */}
      <aside style={{ width: '250px', backgroundColor: '#F9FAFB', padding: '25px', display: 'flex', flexDirection: 'column', borderRight: '1px solid #E2E8F0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px' }}>
          <div style={{ width: '30px', height: '30px', background: 'linear-gradient(135deg, #F57C00, #FF8F00)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>O</span>
          </div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0, color: '#333' }}>
            <span style={{ color: '#FF8F00' }}>range</span> World
          </h2>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: 'white', fontWeight: 'bold', padding: '12px 15px', background: 'linear-gradient(135deg, #F57C00, #FF8F00)', borderRadius: '8px', cursor: 'pointer', boxShadow: '0 4px 10px rgba(255,143,0,0.3)' }}>
            <CloudIconSmall /> Upload Product
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#4A5568', fontWeight: '600', padding: '12px 15px', cursor: 'pointer' }}>
            <PlusCircleIcon /> Recent Bookings
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {/* Header */}
        <header style={{ height: '80px', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', padding: '0 40px' }}>
          <button onClick={() => setIsLoggedIn(false)} style={{ padding: '8px 25px', background: 'white', border: '1px solid #FF8F00', color: '#FF8F00', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}>
            LOGOUT
          </button>
        </header>

        {/* Dashboard Content */}
        <div style={{ padding: '40px', overflowY: 'auto' }}>
          
          {/* Upload Card */}
          <div style={{ background: '#FFFFFF', borderRadius: '12px', padding: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)', marginBottom: '30px' }}>
            <h2 style={{ fontSize: '1.4rem', margin: '0 0 20px 0', color: '#FF8F00', fontWeight: 'bold' }}>Upload Product</h2>
            
            {/* Dashed Drag & Drop Area */}
            <div style={{ 
              border: '2px dashed #FFB74D', 
              borderRadius: '12px', 
              background: '#FFF8E1', 
              padding: '60px 20px', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center',
              textAlign: 'center'
            }}>
              <CloudUploadIcon />
              <h3 style={{ fontSize: '1.2rem', color: '#2D3748', margin: '15px 0 10px 0' }}>Drag & Drop your product image here</h3>
              <p style={{ color: '#718096', fontSize: '0.9rem', marginBottom: '15px' }}>or</p>
              
              <input 
                type="file" 
                accept="image/*" 
                ref={fileInputRef} 
                onChange={handleAutoUpload}
                style={{ display: 'none' }} 
              />
              <button 
                onClick={() => fileInputRef.current.click()} 
                disabled={uploading}
                style={{ 
                  background: '#FF8F00', 
                  color: 'white', 
                  border: 'none', 
                  padding: '12px 30px', 
                  borderRadius: '6px', 
                  fontWeight: 'bold', 
                  fontSize: '1rem', 
                  cursor: uploading ? 'wait' : 'pointer',
                  opacity: uploading ? 0.7 : 1,
                  boxShadow: '0 4px 6px rgba(255,143,0,0.2)'
                }}
              >
                {uploading ? 'Uploading...' : 'Choose Image'}
              </button>
              
              <p style={{ color: '#A0AEC0', fontSize: '0.85rem', marginTop: '15px' }}>JPG, PNG, WEBP (Max. 5MB)</p>
            </div>
          </div>

          {/* Recent Bookings Card */}
          <div style={{ background: '#FFFFFF', borderRadius: '12px', padding: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
            <h2 style={{ fontSize: '1.4rem', margin: '0 0 20px 0', color: '#FF8F00', fontWeight: 'bold' }}>Recent Bookings</h2>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ background: '#F7FAFC', borderBottom: '1px solid #E2E8F0', color: '#4A5568' }}>
                    <th style={{ padding: '15px 20px', fontWeight: '600', width: '50px' }}>#</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600' }}>Customer Name</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600' }}>Service</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600' }}>Date</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600' }}>Status</th>
                    <th style={{ padding: '15px 20px', fontWeight: '600', width: '80px', textAlign: 'center' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {loadingBookings ? (
                    <tr><td colSpan="6" style={{ padding: '40px', textAlign: 'center' }}>Loading...</td></tr>
                  ) : bookings.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ padding: '60px 20px', textAlign: 'center' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.7 }}>
                          <ClipboardIcon />
                          <p style={{ color: '#4A5568', marginTop: '15px', fontSize: '1rem', fontWeight: '500' }}>No bookings found.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    bookings.map((booking, index) => (
                      <tr key={booking._id} style={{ borderBottom: '1px solid #F7FAFC' }}>
                        <td style={{ padding: '15px 20px', color: '#718096' }}>{index + 1}</td>
                        <td style={{ padding: '15px 20px', color: '#2D3748', fontWeight: '500' }}>
                          {booking.name}
                          <div style={{ fontSize: '0.8rem', color: '#A0AEC0', marginTop: '4px', fontWeight: 'normal' }}>{booking.phone}</div>
                          <div style={{ fontSize: '0.8rem', color: '#A0AEC0', marginTop: '2px', fontWeight: 'normal' }}>{booking.email}</div>
                        </td>
                        <td style={{ padding: '15px 20px', color: '#718096' }}>
                          <div style={{ fontWeight: '500', color: '#2D3748' }}>{booking.device}</div>
                          <div style={{ 
                            fontSize: '0.85rem', 
                            marginTop: '6px', 
                            maxWidth: '280px',
                            maxHeight: '65px',
                            overflowY: 'auto',
                            paddingRight: '5px',
                            color: '#4A5568',
                            lineHeight: '1.4'
                          }}>
                            {booking.problem}
                          </div>
                        </td>
                        <td style={{ padding: '15px 20px', color: '#2D3748' }}>{new Date(booking.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                        <td style={{ padding: '15px 20px' }}>
                          <span style={{ padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', background: booking.status === 'Completed' ? '#E8F5E9' : booking.status === 'Pending' ? '#FFF3E0' : '#FFE5E5', color: booking.status === 'Completed' ? '#4CAF50' : booking.status === 'Pending' ? '#FF9800' : '#F44336' }}>
                            {booking.status || 'Pending'}
                          </span>
                        </td>
                        <td style={{ padding: '15px 20px', textAlign: 'center' }}>
                          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                            {booking.status !== 'Completed' && (
                              <button onClick={() => handleCompleteBooking(booking)} style={{ width: '32px', height: '32px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #4CAF50', background: '#E8F5E9', borderRadius: '5px', cursor: 'pointer', transition: '0.2s' }}><CheckIcon /></button>
                            )}
                            <button onClick={() => handleDeleteBooking(booking._id)} style={{ width: '32px', height: '32px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #FF4D6D', background: '#FFE5E5', borderRadius: '5px', cursor: 'pointer', transition: '0.2s' }}><TrashIcon /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
