import React from 'react';

export const GameBoyLoading = ({ progress = 0 }) => {
  return (
    <div className="text-center space-y-6">
      <div className="font-mono text-lg" style={{ color: '#0f380f' }}>
        GENERATING POKEMON...
      </div>
      
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="border-2 h-4 mx-4" style={{ borderColor: '#306230' }}>
          <div 
            className="h-full transition-all duration-500"
            style={{ 
              width: `${progress}%`,
              backgroundColor: '#0f380f'
            }}
          />
        </div>
        <div className="font-mono text-sm" style={{ color: '#306230' }}>
          {progress}%
        </div>
      </div>
      
      {/* Animation */}
      <div className="flex justify-center space-x-2">
        <div 
          className="w-3 h-3 rounded-full animate-bounce"
          style={{ backgroundColor: '#0f380f', animationDelay: '0ms' }}
        />
        <div 
          className="w-3 h-3 rounded-full animate-bounce"
          style={{ backgroundColor: '#306230', animationDelay: '150ms' }}
        />
        <div 
          className="w-3 h-3 rounded-full animate-bounce"
          style={{ backgroundColor: '#8bac0f', animationDelay: '300ms' }}
        />
      </div>
      
      {/* Status Text */}
      <div className="font-mono text-xs" style={{ color: '#306230' }}>
        PLEASE WAIT...
      </div>
    </div>
  );
};
