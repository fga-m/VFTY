
import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import ShuffleAnimation from './components/ShuffleAnimation';
import VerseDisplay from './components/VerseDisplay';
import { AppState, Verse } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [selectedVerse, setSelectedVerse] = useState<Verse | null>(null);

  const startShuffle = () => {
    setAppState('shuffling');
  };

  const handleShuffleComplete = (verse: Verse) => {
    setSelectedVerse(verse);
    setAppState('display');
  };

  return (
    <main className="min-h-screen font-sans antialiased text-stone-900 bg-stone-50 select-none">
      {appState === 'welcome' && (
        <WelcomeScreen onStart={startShuffle} />
      )}
      
      {appState === 'shuffling' && (
        <ShuffleAnimation onComplete={handleShuffleComplete} />
      )}
      
      {appState === 'display' && selectedVerse && (
        <VerseDisplay 
          verse={selectedVerse} 
          onShuffleAgain={startShuffle} 
        />
      )}

      {/* Subtle bottom safe-area background for mobile feels */}
      <div className="fixed bottom-0 left-0 right-0 h-8 pointer-events-none bg-gradient-to-t from-stone-50/50 to-transparent"></div>
    </main>
  );
};

export default App;
