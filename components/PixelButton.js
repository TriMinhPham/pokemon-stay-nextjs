import React from 'react';

export const PixelButton = ({ onClick, children, disabled = false, variant = 'primary' }) => {
  const variants = {
    primary: 'bg-gray-800 text-green-400 border-green-400',
    secondary: 'bg-gray-700 text-yellow-400 border-yellow-400',
    danger: 'bg-gray-900 text-red-400 border-red-400'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-2 border-2 font-mono text-xs font-bold tracking-wide
        hover:bg-gray-600 transition-colors disabled:opacity-50
        ${variants[variant]}
      `}
    >
      {children}
    </button>
  );
};
