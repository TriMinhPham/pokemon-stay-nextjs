import React from 'react';
import { gbColors } from '../lib/constants';

// GameBoy Color Style Button Component
const PixelButton = ({ onClick, children, disabled, variant = 'primary' }) => {
  const getVariantStyles = () => {
    const baseStyle = {
      fontFamily: 'monospace',
      letterSpacing: '1px',
      textShadow: '1px 1px 0px rgba(0,0,0,0.5)'
    };

    switch (variant) {
      case 'primary':
        return {
          ...baseStyle,
          backgroundColor: gbColors.gbcDPad,
          color: gbColors.gbcSilver,
          borderColor: gbColors.gbcBlack
        };
      case 'secondary':
        return {
          ...baseStyle,
          backgroundColor: gbColors.gbcGray,
          color: gbColors.gbcSilver,
          borderColor: gbColors.gbcLightGray
        };
      case 'danger':
        return {
          ...baseStyle,
          backgroundColor: gbColors.gbcButtonA,
          color: 'white',
          borderColor: '#DC2626'
        };
      default:
        return baseStyle;
    }
  };

  const hoverStyles = {
    primary: { backgroundColor: gbColors.gbcLightGray },
    secondary: { backgroundColor: gbColors.gbcLightGray },
    danger: { backgroundColor: '#DC2626' }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="px-4 py-2 border-2 text-xs font-bold transition-all duration-150 disabled:opacity-50 shadow-lg hover:shadow-xl active:shadow-md transform hover:-translate-y-0.5 active:translate-y-0"
      style={getVariantStyles()}
      onMouseEnter={(e) => {
        if (!disabled) {
          Object.assign(e.target.style, hoverStyles[variant]);
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          Object.assign(e.target.style, getVariantStyles());
        }
      }}
    >
      {children}
    </button>
  );
};

export default PixelButton;
