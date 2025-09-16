import React from 'react';
import PixelButton from './PixelButton';

// Game Boy Action Buttons
const GameBoyActions = ({ onRegenerate, onDownload, onShare, onAnalyze, isRegenerating, hasPokeballsLeft }) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      <PixelButton 
        onClick={onRegenerate} 
        disabled={isRegenerating || !hasPokeballsLeft}
        variant="secondary"
      >
        {isRegenerating ? 'WAIT...' : hasPokeballsLeft ? 'REGEN' : 'NO BALLS'}
      </PixelButton>
      
      <PixelButton onClick={onDownload}>
        SAVE
      </PixelButton>
      
      <PixelButton onClick={onShare} variant="secondary">
        SHARE
      </PixelButton>
      
      <PixelButton onClick={onAnalyze} variant="danger">
        ANALYZE
      </PixelButton>
    </div>
  );
};

export default GameBoyActions;
