import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Upload, Camera, Download, Share2, Zap, X, RotateCcw, Search, Heart, Shield, Activity } from 'lucide-react';

// Simulated API functions (replace with actual API calls)
const api = {
  uploadImage: async (file) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { jobId: Math.random().toString(36).substr(2, 9) };
  },
  
  getJobStatus: async (jobId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const random = Math.random();
    if (random < 0.3) return { status: 'processing', progress: Math.floor(Math.random() * 100) };
    return {
      status: 'completed',
      result: {
        composited_image_url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjOWJiYzBmIi8+PHJlY3QgeD0iNDAiIHk9IjYwIiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjOGJhYzBmIi8+PHJlY3QgeD0iNjAiIHk9IjQwIiB3aWR0aD0iODAiIGhlaWdodD0iNDAiIGZpbGw9IiM4YmFjMGYiLz48cmVjdCB4PSI3MCIgeT0iNzAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzU5NzMwZiIvPjxyZWN0IHg9Ijc1IiB5PSI1NSIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjMzA2MjMwIi8+PHJlY3QgeD0iMTE1IiB5PSI1NSIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjMzA2MjMwIi8+PHJlY3QgeD0iODUiIHk9IjEyMCIgd2lkdGg9IjMwIiBoZWlnaHQ9IjUiIGZpbGw9IiMzMDYyMzAiLz48L3N2Zz4=',
        creature: {
          name: 'TIDERILL',
          typing: ['WATER', 'FAIRY'],
          size: 'SMALL',
          temperament: 'PLAYFUL',
          fun_fact: 'LOVES TO COLLECT SHINY SHELLS!'
        }
      }
    };
  },
  
  getPokedexEntry: async (jobId) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      name: 'TIDERILL',
      typing: ['WATER', 'FAIRY'],
      height_cm: 58,
      weight_kg: 12,
      stats: { attack: 55, defense: 40, speed: 60, hp: 70 },
      behavior: 'HUMS SOFTLY NEAR THE TIDE TO ATTRACT CRABS AND SMALL FISH. KNOWN TO BE VERY FRIENDLY.',
      rarity: 'RARE',
      seen_in: 'COASTAL BEACH'
    };
  },
  
  regenerate: async (jobId) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return { jobId: Math.random().toString(36).substr(2, 9) };
  }
};

// Game Boy Colors
const gbColors = {
  darkest: '#0f380f',
  dark: '#306230',
  light: '#8bac0f',
  lightest: '#9bbc0f'
};

// Pixel Art Type Badge Component
const TypeBadge = ({ type }) => {
  return (
    <div className="bg-gray-900 px-3 py-1 border-2 border-gray-600" style={{ 
      fontFamily: 'monospace',
      fontSize: '10px',
      letterSpacing: '1px'
    }}>
      <span style={{ color: gbColors.lightest }}>{type}</span>
    </div>
  );
};

// Game Boy Screen Component
const GameBoyScreen = ({ children, title }) => {
  return (
    <div className="bg-gray-300 p-6 rounded-lg shadow-2xl border-4 border-gray-600">
      {/* Game Boy Header */}
      <div className="text-center mb-4">
        <div style={{ 
          fontFamily: 'monospace', 
          fontSize: '12px', 
          color: '#333',
          letterSpacing: '2px',
          fontWeight: 'bold'
        }}>
          GAME BOY
        </div>
      </div>
      
      {/* Screen */}
      <div 
        className="border-4 border-gray-800 p-4 shadow-inner"
        style={{ 
          backgroundColor: gbColors.lightest,
          minHeight: '400px',
          position: 'relative'
        }}
      >
        {/* Screen scan lines effect */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, ${gbColors.darkest} 2px, ${gbColors.darkest} 4px)`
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
      
      {/* Game Boy Controls */}
      <div className="mt-4 flex justify-between items-center">
        {/* D-Pad */}
        <div className="relative">
          <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center">
            <div className="text-gray-400 text-xs">D-PAD</div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex space-x-2">
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">A</span>
          </div>
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">B</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Pixelated Button Component
const PixelButton = ({ onClick, children, disabled, variant = 'primary' }) => {
  const variants = {
    primary: `bg-gray-800 text-green-400 border-green-400`,
    secondary: `bg-gray-700 text-yellow-400 border-yellow-400`,
    danger: `bg-gray-900 text-red-400 border-red-400`
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-2 border-2 font-mono text-xs font-bold
        hover:bg-gray-600 transition-colors disabled:opacity-50
        ${variants[variant]}
      `}
      style={{ letterSpacing: '1px' }}
    >
      {children}
    </button>
  );
};

// Upload Box Component
const GameBoyUploadBox = ({ onFileSelect, selectedFile }) => {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onFileSelect(files[0]);
    }
  }, [onFileSelect]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="text-center space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      
      {selectedFile ? (
        <div className="space-y-3">
          <div 
            className="border-2 border-dashed p-4 mx-auto max-w-48"
            style={{ 
              borderColor: gbColors.dark,
              backgroundColor: gbColors.light 
            }}
          >
            <div 
              className="text-center text-xs font-mono"
              style={{ color: gbColors.darkest }}
            >
              IMAGE LOADED
            </div>
            <div 
              className="text-center text-xs font-mono mt-1"
              style={{ color: gbColors.dark }}
            >
              {selectedFile.name.slice(0, 20)}...
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div 
            className={`border-2 border-dashed p-8 transition-colors ${
              isDragging ? 'border-gray-900' : 'border-gray-700'
            }`}
            style={{ backgroundColor: isDragging ? gbColors.light : 'transparent' }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <div 
              className="text-center font-mono text-xs"
              style={{ color: gbColors.darkest }}
            >
              ▲ DRAG IMAGE HERE ▲
            </div>
          </div>
          
          <div className="flex justify-center space-x-3">
            <PixelButton onClick={() => fileInputRef.current?.click()}>
              SELECT
            </PixelButton>
            <PixelButton 
              onClick={() => alert('CAMERA NOT AVAILABLE')}
              variant="secondary"
            >
              CAMERA
            </PixelButton>
          </div>
        </div>
      )}
    </div>
  );
};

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

// Game Boy Creature Card
const GameBoyCreatureCard = ({ creature }) => {
  return (
    <div className="space-y-4">
      {/* Name */}
      <div 
        className="text-center font-mono text-lg font-bold border-b-2 pb-2"
        style={{ 
          color: gbColors.darkest,
          borderColor: gbColors.dark 
        }}
      >
        {creature.name}
      </div>
      
      {/* Types */}
      <div className="flex justify-center space-x-2">
        {creature.typing.map(type => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs font-mono">
        <div>
          <div style={{ color: gbColors.dark }}>SIZE:</div>
          <div style={{ color: gbColors.darkest }}>{creature.size}</div>
        </div>
        <div>
          <div style={{ color: gbColors.dark }}>TYPE:</div>
          <div style={{ color: gbColors.darkest }}>{creature.temperament}</div>
        </div>
      </div>
      
      {/* Fun Fact Box */}
      <div 
        className="border-2 p-3"
        style={{ 
          borderColor: gbColors.dark,
          backgroundColor: gbColors.light 
        }}
      >
        <div 
          className="text-xs font-mono text-center"
          style={{ color: gbColors.darkest }}
        >
          {creature.fun_fact}
        </div>
      </div>
    </div>
  );
};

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

// Main App Component
const PokemonStayApp = () => {
  const [currentPage, setCurrentPage] = useState('upload');
  const [selectedFile, setSelectedFile] = useState(null);
  const [currentJobId, setCurrentJobId] = useState(null);
  const [jobProgress, setJobProgress] = useState(0);
  const [resultData, setResultData] = useState(null);
  const [showPokedex, setShowPokedex] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  // Simulate job polling
  useEffect(() => {
    if (currentPage === 'loading' && currentJobId) {
      const pollJob = async () => {
        try {
          const status = await api.getJobStatus(currentJobId);
          if (status.status === 'completed') {
            setResultData(status.result);
            setCurrentPage('result');
          } else if (status.status === 'processing') {
            setJobProgress(status.progress || 0);
            setTimeout(pollJob, 1000);
          } else if (status.status === 'failed') {
            setCurrentPage('error');
          }
        } catch (error) {
          setCurrentPage('error');
        }
      };
      pollJob();
    }
  }, [currentPage, currentJobId]);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;

    try {
      setCurrentPage('loading');
      setJobProgress(0);
      const response = await api.uploadImage(selectedFile);
      setCurrentJobId(response.jobId);
    } catch (error) {
      setCurrentPage('error');
    }
  };

  const handleRegenerate = async () => {
    if (!currentJobId) return;

    try {
      setIsRegenerating(true);
      const response = await api.regenerate(currentJobId);
      setCurrentJobId(response.jobId);
      setCurrentPage('loading');
      setJobProgress(0);
    } catch (error) {
      setCurrentPage('error');
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleDownload = () => {
    if (resultData?.composited_image_url) {
      const link = document.createElement('a');
      link.href = resultData.composited_image_url;
      link.download = `${resultData.creature.name}-pokemon.png`;
      link.click();
    }
  };

  const handleShare = async () => {
    alert('LINK COPIED TO MEMORY!');
  };

  const handleAnalyze = () => {
    setShowPokedex(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'upload':
        return (
          <GameBoyScreen title="POKEMON STAY v1.0">
            <div className="space-y-6">
              <div 
                className="text-center font-mono text-sm"
                style={{ color: gbColors.darkest }}
              >
                TRANSFORM YOUR PHOTOS<br/>
                INTO POCKET MONSTERS!
              </div>
              
              <GameBoyUploadBox onFileSelect={handleFileSelect} selectedFile={selectedFile} />
              
              {selectedFile && (
                <div className="text-center">
                  <PixelButton onClick={handleGenerate}>
                    START GENERATION
                  </PixelButton>
                </div>
              )}
            </div>
          </GameBoyScreen>
        );

      case 'loading':
        return (
          <GameBoyScreen title="GENERATION IN PROGRESS">
            <GameBoyLoading progress={jobProgress} />
          </GameBoyScreen>
        );

      case 'result':
        return (
          <GameBoyScreen title="GENERATION COMPLETE!">
            <div className="space-y-4">
              {/* Generated Image */}
              <div className="text-center">
                <div 
                  className="mx-auto border-4 p-2 max-w-48"
                  style={{ 
                    borderColor: gbColors.dark,
                    backgroundColor: gbColors.light 
                  }}
                >
                  <img 
                    src={resultData.composited_image_url} 
                    alt="Generated Pokemon"
                    className="w-full pixelated"
                    style={{ imageRendering: 'pixelated' }}
                  />
                </div>
              </div>
              
              <GameBoyCreatureCard creature={resultData.creature} />
              
              <GameBoyActions 
                onRegenerate={handleRegenerate}
                onDownload={handleDownload}
                onShare={handleShare}
                onAnalyze={handleAnalyze}
                isRegenerating={isRegenerating}
              />
              
              <div className="text-center">
                <PixelButton
                  onClick={() => {
                    setCurrentPage('upload');
                    setSelectedFile(null);
                    setResultData(null);
                    setCurrentJobId(null);
                  }}
                  variant="secondary"
                >
                  NEW GENERATION
                </PixelButton>
              </div>
            </div>
          </GameBoyScreen>
        );

      case 'error':
        return (
          <GameBoyScreen title="ERROR!">
            <div className="text-center space-y-4">
              <div 
                className="font-mono text-4xl"
                style={{ color: gbColors.darkest }}
              >
                ▲!▲
              </div>
              <div 
                className="font-mono text-sm"
                style={{ color: gbColors.dark }}
              >
                GENERATION FAILED!<br/>
                PLEASE TRY AGAIN.
              </div>
              <PixelButton
                onClick={() => {
                  setCurrentPage('upload');
                  setSelectedFile(null);
                  setCurrentJobId(null);
                }}
              >
                RESTART
              </PixelButton>
            </div>
          </GameBoyScreen>
        );

      default:
        return null;
    }
  };

  return (
    <div 
      className="min-h-screen p-4 flex items-center justify-center"
      style={{ backgroundColor: '#8b956d' }}
    >
      <div className="w-full max-w-md">
        {renderPage()}
        
        {showPokedex && currentJobId && (
          <GameBoyPokedexModal 
            jobId={currentJobId} 
            onClose={() => setShowPokedex(false)} 
          />
        )}
      </div>
    </div>
  );
};

export default PokemonStayApp;
