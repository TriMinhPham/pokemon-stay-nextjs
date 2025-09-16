import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { GameBoyShell } from '../../components/GameBoyShell';
import { GameBoyScreen } from '../../components/GameBoyScreen';
import { GameBoyCreatureCard } from '../../components/GameBoyCreatureCard';
import { GameBoyActions } from '../../components/GameBoyActions';
import { PokeballCounter } from '../../components/GameBoyActions';
import { getPokeBallData } from '../../lib/constants';

export default function ResultPage() {
  const router = useRouter();
  const { jobId } = router.query;
  
  const [resultData, setResultData] = useState(null);
  const [pokeballData, setPokeballData] = useState({ date: '', remaining: 3, used: 0 });
  const [showPokedex, setShowPokedex] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPokeballData(getPokeBallData());
    
    const fetchResult = async () => {
      try {
        const response = await fetch(`/api/jobs/${jobId}`);
        const status = await response.json();
        
        if (status.status === 'completed' && status.result) {
          setResultData(status.result);
        } else {
          router.push('/error');
        }
      } catch (error) {
        console.error('Failed to fetch result:', error);
        router.push('/error');
      } finally {
        setLoading(false);
      }
    };

    if (jobId) {
      fetchResult();
    }
  }, [jobId, router]);

  if (loading || !resultData) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <GameBoyShell>
          <GameBoyScreen title="LOADING RESULT...">
            <div className="text-center font-mono" style={{ color: '#0f380f' }}>
              PLEASE WAIT...
            </div>
          </GameBoyScreen>
        </GameBoyShell>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 flex items-center justify-center">
      <GameBoyShell>
        <GameBoyScreen title="GENERATION COMPLETE!">
          <div className="space-y-4">
            <PokeballCounter pokeballData={pokeballData} />
            
            {/* Generated Image */}
            <div className="text-center">
              <div className="mx-auto border-4 p-2 max-w-48" style={{ 
                borderColor: '#306230',
                backgroundColor: '#8bac0f' 
              }}>
                <img 
                  src={resultData.composited_image_url} 
                  alt="Generated Pokemon"
                  className="w-full pixelated"
                />
              </div>
            </div>
            
            <GameBoyCreatureCard creature={resultData.creature} />
            
            <GameBoyActions 
              jobId={jobId}
              resultData={resultData}
              pokeballData={pokeballData}
              onAnalyze={() => setShowPokedex(true)}
              onPokeballUpdate={setPokeballData}
            />
          </div>
        </GameBoyScreen>
      </GameBoyShell>
    </div>
  );
}
