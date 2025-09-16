import React, { useState } from 'react';
import { gbColors } from '../lib/constants';
import PixelButton from './PixelButton';

// Game Boy Color Auth Modal
const GameBoyAuthModal = ({ onLogin }) => {
  const [username, setUsername] = useState('');

  const handleLogin = () => {
    if (username.trim()) {
      onLogin(username.trim());
    }
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center p-4 z-50"
      style={{ 
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(4px)' 
      }}
    >
      <div 
        className="p-6 rounded-2xl border-4 w-full max-w-xs shadow-2xl"
        style={{ 
          backgroundColor: gbColors.gbcPurple,
          borderColor: gbColors.gbcDarkPurple,
          background: `linear-gradient(145deg, ${gbColors.gbcLightPurple}, ${gbColors.gbcPurple})`,
          minHeight: '400px'
        }}
      >
        {/* GameBoy Color Header */}
        <div className="text-center mb-4">
          <div style={{ 
            fontFamily: 'Impact, monospace', 
            fontSize: '12px', 
            color: gbColors.gbcSilver,
            letterSpacing: '2px',
            fontWeight: 'bold',
            textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
          }}>
            GAME BOY COLOR
          </div>
        </div>

        {/* Screen Bezel */}
        <div 
          className="p-3 rounded-lg shadow-inner border-2"
          style={{ 
            backgroundColor: gbColors.gbcBlack,
            borderColor: gbColors.gbcGray 
          }}
        >
          {/* LCD Screen */}
          <div 
            className="border-2 p-4 shadow-inner rounded"
            style={{ 
              backgroundColor: gbColors.gbcScreen,
              borderColor: gbColors.gbcScreenDark,
              background: `linear-gradient(135deg, ${gbColors.gbcScreen} 0%, #A8B8C8 100%)`
            }}
          >
            <div className="text-center space-y-4">
              <div 
                className="font-mono text-lg font-bold border-b-2 pb-2"
                style={{ 
                  color: gbColors.darkest,
                  borderColor: gbColors.dark 
                }}
              >
                PLAYER LOGIN
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ENTER YOUR NAME"
                className="w-full p-2 text-center font-mono text-sm border-2 rounded"
                style={{
                  backgroundColor: gbColors.light,
                  borderColor: gbColors.dark,
                  color: gbColors.darkest
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleLogin();
                  }
                }}
              />
              <PixelButton onClick={handleLogin} variant="primary">
                LOGIN
              </PixelButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameBoyAuthModal;
