import React from 'react';
import './Controls.css';

function Controls({ children, className = '' }) {
  return (
    <div className={`controls ${className}`}>
      {children}
    </div>
  );
}

export default Controls;

