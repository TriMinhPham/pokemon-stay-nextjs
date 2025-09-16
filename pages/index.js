import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { GameBoyShell } from '../components/GameBoyShell';
import { GameBoyScreen } from '../components/GameBoyScreen';
import { PixelButton } from '../components/PixelButton';
import { PokeballCounter } from '../components/GameBoyActions';
import { GameBoyUploadBox } from '../components/GameBoyUploadBox';
import { getPokeBallData, usePokeball } from '../lib/constants';

export default function HomePage() {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState(null);
  const [pokeballData, setPokeballData] = useState({ date: '', remaining: 3, used: 0 });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    setPokeballData(getPokeBallData());
  }, []);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
  };

  const handleGenerate = async () => {
    if (!selectedFile || pokeballData.remaining <= 0) return;

    try {
      setIsGenerating(true);
      
      // Use a pokeball
      const newPokeballData = usePokeball();
      setPokeballData(newPokeballData);
      
      // Call your API
      const formData = new FormData();
      formData.append('image', selectedFile);
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      const result = await response.json();
      router.push(`/loading/${result.jobId}`);
    } catch (error) {
      console.error('Generation failed:', error);
      router.push('/error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen p-4 flex items-center justify-center">
      <GameBoyShell>
        <GameBoyScreen title="POKEMON STAY v1.0">
          <div className="space-y-6">
            <PokeballCounter pokeballData={pokeballData} />
            
            {pokeballData.remaining > 0 ? (
              <>
                <div className="text-center font-mono text-sm" style={{ color: '#0f380f' }}>
                  TRANSFORM YOUR PHOTOS<br/>
                  INTO POCKET MONSTERS!
                </div>
                
                <GameBoyUploadBox onFileSelect={handleFileSelect} selectedFile={selectedFile} />
                
                {selectedFile && (
                  <div className="text-center">
                    <PixelButton 
                      onClick={handleGenerate}
                      disabled={isGenerating}
                    >
                      {isGenerating ? 'USING...' : 'USE POKEBALL'}
                    </PixelButton>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center space-y-4">
                <div className="font-mono text-lg" style={{ color: '#0f380f' }}>
                  NO POKEBALLS LEFT!
                </div>
                <div className="border-2 p-4" style={{ 
                  borderColor: '#306230',
                  backgroundColor: '#8bac0f' 
                }}>
                  <div className="font-mono text-xs mb-2" style={{ color: '#306230' }}>
                    DAILY RESET IN:
                  </div>
                  <div className="font-mono text-sm font-bold" style={{ color: '#0f380f' }}>
                    COMING SOON
                  </div>
                </div>
              </div>
            )}
          </div>
        </GameBoyScreen>
      </GameBoyShell>
    </div>
  );
}
