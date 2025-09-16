import React, { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { gbColors } from '../lib/constants';
import PixelButton from './PixelButton';
import TypeBadge from './TypeBadge';

// Game Boy Pokedex Modal
const GameBoyPokedexModal = ({ jobId, onClose }) => {
  const [pokedexData, setPokedexData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const fetchPokedexData = async () => {
      try {
        const data = await api.getPokedexEntry(jobId);
        setPokedexData(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch Pokedex data:', error);
        setLoading(false);
      }
    };

    fetchPokedexData();
  }, [jobId]);

  // Typing animation effect
  useEffect(() => {
    if (pokedexData && !loading) {
      const fullText = pokedexData.behavior;
      const timer = setTimeout(() => {
        if (textIndex < fullText.length) {
          setCurrentText(fullText.slice(0, textIndex + 1));
          setTextIndex(textIndex + 1);
        }
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [pokedexData, loading, textIndex]);

  const StatBar = ({ label, value }) => (
    <div className="flex items-center space-x-2 text-xs font-mono">
      <span style={{ color: gbColors.dark, width: '40px' }}>{label}:</span>
      <div 
        className="flex-1 h-3 border"
        style={{ 
          backgroundColor: gbColors.lightest,
          borderColor: gbColors.dark 
        }}
      >
        <div 
          className="h-full transition-all duration-1000"
          style={{ 
            width: `${(value / 100) * 100}%`,
            backgroundColor: gbColors.darkest 
          }}
        />
      </div>
      <span style={{ color: gbColors.darkest, width: '20px' }}>{value}</span>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-400 p-6 rounded-lg border-4 border-gray-700 max-w-md w-full">
        {/* Pokedex Header */}
        <div className="flex items-center justify-between mb-4">
          <div 
            className="font-mono text-sm font-bold"
            style={{ color: '#333' }}
          >
            POKEDEX v1.0
          </div>
          <PixelButton onClick={onClose} variant="danger">
            CLOSE
          </PixelButton>
        </div>

        {/* Main Screen */}
        <div 
          className="border-4 p-4 min-h-80"
          style={{ 
            backgroundColor: gbColors.lightest,
            borderColor: gbColors.darkest 
          }}
        >
          {loading ? (
            <div className="text-center py-8">
              <div 
                className="font-mono text-sm animate-pulse"
                style={{ color: gbColors.darkest }}
              >
                LOADING ENTRY...
              </div>
              <div 
                className="mt-2 font-mono text-xs"
                style={{ color: gbColors.dark }}
              >
                ■□■□■□■□
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Header */}
              <div className="text-center">
                <div 
                  className="font-mono text-lg font-bold"
                  style={{ color: gbColors.darkest }}
                >
                  {pokedexData.name}
                </div>
                <div className="flex justify-center space-x-1 mt-2">
                  {pokedexData.typing.map(type => (
                    <TypeBadge key={type} type={type} />
                  ))}
                </div>
              </div>

              {/* Physical Stats */}
              <div 
                className="grid grid-cols-2 gap-2 text-xs font-mono border-t-2 pt-2"
                style={{ borderColor: gbColors.dark }}
              >
                <div>
                  <span style={{ color: gbColors.dark }}>HEIGHT:</span>
                  <div style={{ color: gbColors.darkest }}>{pokedexData.height_cm}CM</div>
                </div>
                <div>
                  <span style={{ color: gbColors.dark }}>WEIGHT:</span>
                  <div style={{ color: gbColors.darkest }}>{pokedexData.weight_kg}KG</div>
                </div>
              </div>

              {/* Battle Stats */}
              <div 
                className="space-y-2 border-t-2 pt-2"
                style={{ borderColor: gbColors.dark }}
              >
                <div 
                  className="font-mono text-xs font-bold"
                  style={{ color: gbColors.dark }}
                >
                  STATS:
                </div>
                <StatBar label="HP" value={pokedexData.stats.hp} />
                <StatBar label="ATK" value={pokedexData.stats.attack} />
                <StatBar label="DEF" value={pokedexData.stats.defense} />
                <StatBar label="SPD" value={pokedexData.stats.speed} />
              </div>

              {/* Behavior */}
              <div 
                className="border-t-2 pt-2"
                style={{ borderColor: gbColors.dark }}
              >
                <div 
                  className="font-mono text-xs font-bold mb-1"
                  style={{ color: gbColors.dark }}
                >
                  BEHAVIOR:
                </div>
                <div 
                  className="font-mono text-xs leading-relaxed min-h-16"
                  style={{ color: gbColors.darkest }}
                >
                  {currentText}
                  {textIndex < pokedexData.behavior.length && (
                    <span className="animate-pulse">|</span>
                  )}
                </div>
              </div>

              {/* Location & Rarity */}
              <div 
                className="grid grid-cols-2 gap-2 text-xs font-mono border-t-2 pt-2"
                style={{ borderColor: gbColors.dark }}
              >
                <div>
                  <span style={{ color: gbColors.dark }}>RARITY:</span>
                  <div style={{ color: gbColors.darkest }}>{pokedexData.rarity}</div>
                </div>
                <div>
                  <span style={{ color: gbColors.dark }}>HABITAT:</span>
                  <div style={{ color: gbColors.darkest }}>{pokedexData.seen_in}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameBoyPokedexModal;
