import React, { useState, useEffect } from 'react';
import { gbColors } from '../lib/constants';

// Game Boy Loading Animation
const GameBoyLoading = ({ progress = 0 }) => {
  const [dots, setDots] = useState('');
  
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '■');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center space-y-6">
      {/* Pixelated Pokemon Sprite */}
      <div className="mx-auto w-24 h-24 relative">
        <div 
          className="w-full h-full border-4 animate-pulse"
          style={{ 
            backgroundColor: gbColors.light,
            borderColor: gbColors.dark 
          }}
        >
          <div 
            className="w-full h-full flex items-center justify-center font-mono text-xs"
            style={{ color: gbColors.darkest }}
          >
            ♦♦♦<br/>♦?♦<br/>♦♦♦
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        <div 
          className="font-mono text-sm font-bold"
          style={{ color: gbColors.darkest }}
        >
          GENERATING{dots}
        </div>
        
        {/* Pixel Progress Bar */}
        <div className="w-48 mx-auto">
          <div 
            className="h-4 border-2"
            style={{ 
              backgroundColor: gbColors.lightest,
              borderColor: gbColors.dark 
            }}
          >
            <div 
              className="h-full transition-all duration-300"
              style={{ 
                width: `${progress}%`,
                backgroundColor: gbColors.darkest 
              }}
            />
          </div>
          <div 
            className="text-xs font-mono mt-1"
            style={{ color: gbColors.dark }}
          >
            {progress}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameBoyLoading;
