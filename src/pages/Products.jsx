import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Products() {
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/products');
      const result = await response.json();
      if (result.success) {
        setProductsList(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: 'center', marginBottom: '60px' }}
      >
        <h1 className="orbitron neon-text" style={{ fontSize: '3rem', marginBottom: '15px' }}>Our Products</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Explore our wide range of premium devices and accessories.
        </p>
      </motion.div>

      {loading ? (
        <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>Loading products...</p>
      ) : productsList.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No products available at the moment.</p>
      ) : (
        <div style={{
          columnCount: 'auto',
          columnWidth: '300px',
          columnGap: '30px'
        }}>
          {productsList.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass"
              style={{
                breakInside: 'avoid',
                marginBottom: '30px',
                borderRadius: '16px',
                overflow: 'hidden',
                background: 'var(--bg-main)'
              }}
            >
              <img 
                src={product.image} 
                alt="Gallery Item" 
                style={{ 
                  width: '100%', 
                  display: 'block',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }} 
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            </motion.div>
        ))}
        </div>
      )}
    </div>
  );
}
