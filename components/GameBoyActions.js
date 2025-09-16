import React from 'react';
import { PixelButton } from './PixelButton';
import { useRouter } from 'next/router';

// Pokeball Counter Component
export const PokeballCounter = ({ pokeballData }) => {
  return (
    <div className="text-center space-y-2">
      <div className="font-mono text-xs gameboy-dark-green">
        BALLS: 
      </div>
      <div className="flex justify-center space-x-1">
        {Array.from({ length: 3 }, (_, i) => (
          <div
            key={i}
            className={`pokeball pokeball-md ${
              i < pokeballData.remaining ? 'pokeball-active' : 'pokeball-used'
            }`}
          />
        ))}
      </div>
      <div className="font-mono text-xs gameboy-darkest">
        {pokeballData.remaining}/3
      </div>
    </div>
  );
};

// Game Boy Actions Component
export const GameBoyActions = ({ 
  jobId, 
  resultData, 
  pokeballData, 
  onAnalyze, 
  onPokeballUpdate 
}) => {
  const router = useRouter();

  const handleTryAgain = () => {
    router.push('/');
  };

  const handleAnalyze = () => {
    if (onAnalyze) {
      onAnalyze();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-center space-x-3">
        <PixelButton 
          onClick={handleTryAgain}
          variant="secondary"
        >
          TRY AGAIN
        </PixelButton>
        <PixelButton 
          onClick={handleAnalyze}
          variant="primary"
        >
          ANALYZE
        </PixelButton>
      </div>
      
      <div className="text-center">
        <div className="font-mono text-xs" style={{ color: '#306230' }}>
          SAVE OR SHARE YOUR POKEMON!
        </div>
      </div>
    </div>
  );
};
