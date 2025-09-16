import React from 'react';
import { gbColors } from '../lib/constants';

// Pixel Art Type Badge Component
const TypeBadge = ({ type }) => {
  return (
    <div className="bg-gray-900 px-3 py-1 border-2 border-gray-600" style={{ 
      fontFamily: 'monospace',
      fontSize: '10px',
      letterSpacing: '1px'
    }}>
      <span style={{ color: gbColors.lightest }}>{type}</span>
    </div>
  );
};

export default TypeBadge;
