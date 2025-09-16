import React, { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { gbColors } from '../lib/constants';
import GameBoyScreen from '../components/GameBoyScreen';
import GameBoyUploadBox from '../components/GameBoyUploadBox';
import GameBoyLoading from '../components/GameBoyLoading';
import GameBoyCreatureCard from '../components/GameBoyCreatureCard';
import GameBoyActions from '../components/GameBoyActions';
import GameBoyPokedexModal from '../components/GameBoyPokedexModal';
import GameBoyAuthModal from '../components/GameBoyAuthModal';
import PixelButton from '../components/PixelButton';

// Main App Component
const PokemonStayApp = () => {
  const [currentPage, setCurrentPage] = useState('upload');
  const [selectedFile, setSelectedFile] = useState(null);
  const [currentJobId, setCurrentJobId] = useState(null);
  const [jobProgress, setJobProgress] = useState(0);
  const [resultData, setResultData] = useState(null);
  const [showPokedex, setShowPokedex] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [pokeballs, setPokeballs] = useState(3);
  const [referralCode, setReferralCode] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('username');
    if (loggedInUser) {
      setUser(loggedInUser);
    }
  }, []);

  useEffect(() => {
    let userReferralCode = localStorage.getItem('referralCode');
    if (!userReferralCode) {
      userReferralCode = Math.random().toString(36).substr(2, 9).toUpperCase();
      localStorage.setItem('referralCode', userReferralCode);
    }
    setReferralCode(userReferralCode);

    const ref = new URLSearchParams(window.location.search).get('ref');
    if (ref) {
      const referredUsers = JSON.parse(localStorage.getItem('referredUsers') || '[]');
      if (!referredUsers.includes(ref)) {
        const newPokeballCount = (parseInt(localStorage.getItem('pokeballs') || '3', 10)) + 5;
        localStorage.setItem('pokeballs', newPokeballCount);
        setPokeballs(newPokeballCount);
        referredUsers.push(ref);
        localStorage.setItem('referredUsers', JSON.stringify(referredUsers));
        alert('YOU GOT 5 BONUS POKEBALLS FOR USING A REFERRAL LINK!');
      }
    }
  }, []);

  useEffect(() => {
    const lastReset = localStorage.getItem('lastDailyReset');
    const today = new Date().toISOString().slice(0, 10);

    if (lastReset !== today) {
      localStorage.setItem('lastDailyReset', today);
      localStorage.setItem('pokeballs', 3);
      setPokeballs(3);
    } else {
      setPokeballs(parseInt(localStorage.getItem('pokeballs') || '3', 10));
    }
  }, []);

  const handleRegenerate = async () => {
    if (!currentJobId || pokeballs <= 0) return;

    try {
      setIsRegenerating(true);
      const newPokeballCOunt = pokeballs - 1;
      setPokeballs(newPokeballCOunt);
      localStorage.setItem('pokeballs', newPokeballCOunt);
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

  const handleInviteFriend = () => {
    const inviteLink = `${window.location.origin}?ref=${referralCode}`;
    navigator.clipboard.writeText(inviteLink);
    alert('INVITE LINK COPIED TO CLIPBOARD!');
  };

  const handleLogin = (username) => {
    localStorage.setItem('username', username);
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('username');
    setUser(null);
  };

  const handleAnalyze = () => {
    setShowPokedex(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'upload':
        return (
          <GameBoyScreen title={user}>
            <div className="space-y-6">
              <div className="text-right">
                <PixelButton onClick={handleLogout} variant="danger">
                  LOGOUT
                </PixelButton>
              </div>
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
                hasPokeballsLeft={pokeballs > 0}
              />
              
              <div className="text-center">
                <PixelButton onClick={handleInviteFriend} variant="primary">
                  INVITE FRIEND
                </PixelButton>
              </div>
              
              <div 
                className="text-center font-mono text-sm"
                style={{ color: gbColors.darkest }}
              >
                POKEBALLS: {pokeballs}
              </div>
              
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
      style={{ 
        backgroundColor: gbColors.gbcDarkPurple,
        background: `radial-gradient(circle at center, ${gbColors.gbcPurple} 0%, ${gbColors.gbcDarkPurple} 100%)`
      }}
    >
      <div className="w-full max-w-sm">
        {!user && <GameBoyAuthModal onLogin={handleLogin} />}
        {user && renderPage()}
        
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
