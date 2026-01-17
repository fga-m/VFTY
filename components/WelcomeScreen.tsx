
import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen px-8 text-center bg-stone-50 transition-colors duration-500"
    >
      <div className="w-24 h-24 mb-10 bg-stone-900 rounded-full flex items-center justify-center animate-float shadow-2xl transition-transform hover:scale-105">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-stone-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {/* Book shape */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 19.5A2.5 2.5 0 016.5 17H20" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
          {/* Cross on the book */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 7v6m2-3h-4" />
        </svg>
      </div>
      
      <h1 className="text-5xl font-serif font-bold text-stone-800 mb-6 tracking-tight">Verse for the year.</h1>
      <p className="text-stone-500 text-xl mb-16 max-w-xs leading-relaxed font-light italic">
        Click to randomly select a bible verse for your year.
      </p>

      <div className="w-full max-w-xs">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onStart();
          }}
          className="w-full py-4 px-8 bg-stone-800 text-stone-50 rounded-2xl font-bold shadow-xl hover:bg-stone-700 transition-all active:scale-95 flex items-center justify-center space-x-3 group"
        >
          <span>Get your Verse</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      <div className="absolute bottom-12 text-stone-400 text-xs font-bold tracking-[0.3em] uppercase opacity-60">
        promises for 2026
      </div>
    </div>
  );
};

export default WelcomeScreen;
