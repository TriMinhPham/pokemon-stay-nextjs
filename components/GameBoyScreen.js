import React from 'react';

export const GameBoyScreen = ({ children, title }) => {
  return (
    <>
      {/* Title bar */}
      {title && (
        <div className="text-center mb-4 border-b-2 pb-2" style={{ borderColor: '#306230' }}>
          <div className="font-mono text-sm font-bold tracking-wide" style={{ color: '#0f380f' }}>
            {title}
          </div>
        </div>
      )}
      
      {/* Screen content */}
      <div className="relative">
        {children}
      </div>
    </>
  );
};
