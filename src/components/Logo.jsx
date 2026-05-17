import React from 'react';

export default function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', userSelect: 'none' }}>
      {/* Orange Icon acting as 'O' */}
      <div style={{ position: 'relative', width: '50px', height: '50px', marginTop: '5px' }}>
        
        {/* Outer yellow-orange base (forms the left crescent) */}
        <div style={{ position: 'absolute', width: '42px', height: '42px', left: '0', top: '8px', borderRadius: '50%', background: 'linear-gradient(135deg, #FFD54F 10%, #E65100 90%)' }}></div>
        
        {/* White cutout to create the crescent shape and gap */}
        <div style={{ position: 'absolute', width: '42px', height: '42px', left: '6px', top: '8px', borderRadius: '50%', background: '#fff' }}></div>
        
        {/* Inner orange solid circle */}
        <div style={{ position: 'absolute', width: '36px', height: '36px', left: '9px', top: '11px', borderRadius: '50%', background: '#F26F22' }}></div>
        
        {/* Leaves */}
        <div style={{ position: 'absolute', top: '0px', left: '18px', display: 'flex', zIndex: 2 }}>
          {/* Left Dark Green Leaf */}
          <div style={{ width: '12px', height: '14px', background: '#388E3C', borderRadius: '50% 0 50% 0', transform: 'rotate(-10deg)', marginRight: '-2px' }}></div>
          {/* Right Light Green Leaf */}
          <div style={{ width: '10px', height: '12px', background: '#81C784', borderRadius: '0 50% 0 50%', transform: 'rotate(10deg)', marginTop: '4px' }}></div>
        </div>
      </div>

      {/* Text Container */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <span style={{ fontSize: '0.65rem', fontWeight: '900', color: '#313289', letterSpacing: '0.5px', alignSelf: 'center', marginBottom: '-6px', marginLeft: '25px', zIndex: 1 }}>
          CRS GROUPS
        </span>
        <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#F26F22', fontFamily: 'Arial, sans-serif', letterSpacing: '-0.5px' }}>
          range World
        </span>
      </div>
    </div>
  );
}
