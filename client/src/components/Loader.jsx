import React from 'react';

const Loader = ({ size = 20, className = '' }) => (
  <span
    role="status"
    aria-label="Loading"
    className={`inline-block ${className}`}
    style={{
      width: size,
      height: size,
      border: `${size <= 20 ? 2.5 : 3}px solid rgba(255,255,255,0.25)`,
      borderTopColor: '#ffffff',
      borderRadius: '50%',
      animation: 'spin 0.75s linear infinite',
      flexShrink: 0,
    }}
  />
);

export default Loader;
