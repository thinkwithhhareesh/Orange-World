import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/919585823465', '_blank');
  };

  return (
    <button 
      onClick={handleWhatsApp}
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: '#25D366',
        color: 'white',
        border: 'none',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
        zIndex: 1000,
        transition: 'transform 0.3s ease'
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={32} />
    </button>
  );
}
