import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { GameBoyShell } from '../../components/GameBoyShell';
import { GameBoyScreen } from '../../components/GameBoyScreen';
import { GameBoyLoading } from '../../components/GameBoyLoading';

export default function LoadingPage() {
  const router = useRouter();
  const { jobId } = router.query;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!jobId) return;

    const pollJob = async () => {
      try {
        const response = await fetch(`/api/jobs/${jobId}`);
        const status = await response.json();
        
        if (status.status === 'completed') {
          router.push(`/result/${jobId}`);
        } else if (status.status === 'processing') {
          setProgress(status.progress || 0);
          setTimeout(pollJob, 1000);
        } else if (status.status === 'failed') {
          router.push('/error');
        }
      } catch (error) {
        console.error('Polling failed:', error);
        router.push('/error');
      }
    };

    pollJob();
  }, [jobId, router]);

  return (
    <div className="min-h-screen p-4 flex items-center justify-center">
      <GameBoyShell>
        <GameBoyScreen title="GENERATION IN PROGRESS">
          <GameBoyLoading progress={progress} />
        </GameBoyScreen>
      </GameBoyShell>
    </div>
  );
}
