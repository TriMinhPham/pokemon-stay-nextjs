import React from 'react';
import { gbColors } from '../lib/constants';

// Game Boy Screen Component
const GameBoyScreen = ({ children, title }) => {
  return (
    <div 
      className="p-6 rounded-2xl shadow-2xl border-4 w-full max-w-xs mx-auto"
      style={{ 
        backgroundColor: gbColors.gbcPurple,
        borderColor: gbColors.gbcDarkPurple,
        background: `linear-gradient(145deg, ${gbColors.gbcLightPurple}, ${gbColors.gbcPurple})`,
        minHeight: '400px'
      }}
    >
      {/* Game Boy Color Header */}
      <div className="text-center mb-6">
        <div style={{ 
          fontFamily: 'Impact, monospace', 
          fontSize: '14px', 
          color: gbColors.gbcSilver,
          letterSpacing: '3px',
          fontWeight: 'bold',
          textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
        }}>
          GAME BOY COLOR
        </div>
        <div className="flex justify-center mt-2">
          <div 
            className="w-3 h-3 rounded-full mr-2"
            style={{ backgroundColor: gbColors.gbcButtonA }}
          ></div>
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: gbColors.gbcButtonB }}
          ></div>
        </div>
      </div>
      
      {/* User Profile */}
      <div className="text-right mb-3">
        <span className="font-mono text-xs" style={{ color: gbColors.gbcSilver }}>
          PLAYER: {title}
        </span>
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
            minHeight: '400px',
            position: 'relative',
            background: `linear-gradient(135deg, ${gbColors.gbcScreen} 0%, #A8B8C8 100%)`
          }}
        >
          {/* Screen reflection effect */}
          <div 
            className="absolute top-0 left-0 w-full h-1/3 pointer-events-none opacity-10"
            style={{
              background: `linear-gradient(180deg, white 0%, transparent 100%)`
            }}
          />
          
          {/* Title bar */}
          {title && (
            <div 
              className="text-center mb-4 border-b-2 pb-2"
              style={{ 
                color: gbColors.darkest,
                borderColor: gbColors.dark,
                fontFamily: 'monospace',
                fontSize: '14px',
                fontWeight: 'bold',
                letterSpacing: '1px'
              }}
            >
              {title}
            </div>
          )}
          
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </div>
      
      {/* Game Boy Color Controls */}
      <div className="mt-6 flex justify-between items-end">
        {/* D-Pad */}
        <div className="relative">
          <div 
            className="w-16 h-16 rounded-lg shadow-lg flex items-center justify-center border-2"
            style={{ 
              backgroundColor: gbColors.gbcDPad,
              borderColor: gbColors.gbcBlack 
            }}
          >
            {/* D-Pad Cross */}
            <div className="relative">
              <div 
                className="w-2 h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{ backgroundColor: gbColors.gbcGray }}
              />
              <div 
                className="w-8 h-2 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{ backgroundColor: gbColors.gbcGray }}
              />
            </div>
          </div>
          <div 
            className="text-center mt-1 text-xs font-bold"
            style={{ color: gbColors.gbcSilver }}
          >
            D-PAD
          </div>
        </div>
        
        {/* Center Section */}
        <div className="text-center">
          <div className="flex space-x-3 mb-2">
            <div 
              className="px-3 py-1 text-xs font-bold rounded"
              style={{ 
                backgroundColor: gbColors.gbcButtonSelect,
                color: gbColors.gbcSilver 
              }}
            >
              SELECT
            </div>
            <div 
              className="px-3 py-1 text-xs font-bold rounded"
              style={{ 
                backgroundColor: gbColors.gbcButtonStart,
                color: gbColors.gbcSilver 
              }}
            >
              START
            </div>
          </div>
          <div 
            className="text-xs font-bold"
            style={{ color: gbColors.gbcSilver }}
          >
            Nintendo
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="relative">
          <div className="flex space-x-3">
            <div className="flex flex-col items-center">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-2"
                style={{ 
                  backgroundColor: gbColors.gbcButtonB,
                  borderColor: '#D97706' 
                }}
              >
                <span className="text-white text-sm font-bold">B</span>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-2"
                style={{ 
                  backgroundColor: gbColors.gbcButtonA,
                  borderColor: '#DC2626' 
                }}
              >
                <span className="text-white text-sm font-bold">A</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameBoyScreen;
