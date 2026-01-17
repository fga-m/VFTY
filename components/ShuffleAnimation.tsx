
import React, { useState, useEffect } from 'react';
import { Verse } from '../types';
import { VERSES } from '../data/verses';

interface ShuffleAnimationProps {
  onComplete: (verse: Verse) => void;
}

const ShuffleAnimation: React.FC<ShuffleAnimationProps> = ({ onComplete }) => {
  const [currentVerse, setCurrentVerse] = useState<Verse>(VERSES[0]);
  const [iteration, setIteration] = useState(0);

  useEffect(() => {
    const totalIterations = 20;
    const interval = 100; // ms

    if (iteration < totalIterations) {
      const timer = setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * VERSES.length);
        setCurrentVerse(VERSES[randomIndex]);
        setIteration(prev => prev + 1);
      }, interval);
      return () => clearTimeout(timer);
    } else {
      const finalVerse = VERSES[Math.floor(Math.random() * VERSES.length)];
      onComplete(finalVerse);
    }
  }, [iteration, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 bg-stone-50">
      <div className="w-full max-w-sm p-10 bg-white rounded-3xl shadow-2xl border border-stone-100 flex flex-col items-center justify-center min-h-[400px]">
        <div className="animate-pulse space-y-6 text-center w-full">
          <div className="h-4 w-24 bg-stone-100 rounded-full mx-auto mb-4" />
          <div className="space-y-3">
            <div className="h-6 w-full bg-stone-100 rounded-lg" />
            <div className="h-6 w-5/6 bg-stone-100 rounded-lg mx-auto" />
            <div className="h-6 w-4/6 bg-stone-100 rounded-lg mx-auto" />
          </div>
          <p className="font-serif italic text-stone-300 text-xl blur-[1px]">
             &ldquo;{currentVerse.text.substring(0, 100)}...&rdquo;
          </p>
          <div className="h-4 w-32 bg-stone-100 rounded-full mx-auto mt-8" />
        </div>
        
        <div className="mt-12 flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-stone-200 border-t-stone-800 rounded-full animate-spin"></div>
            <p className="mt-4 text-stone-400 font-medium tracking-wide uppercase text-xs">Selecting Promise...</p>
        </div>
      </div>
    </div>
  );
};

export default ShuffleAnimation;
