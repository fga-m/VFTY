
import React, { useState } from 'react';
import { Verse } from '../types';

interface VerseDisplayProps {
  verse: Verse;
  onShuffleAgain: () => void;
}

const VerseDisplay: React.FC<VerseDisplayProps> = ({ verse, onShuffleAgain }) => {
  const [showButton, setShowButton] = useState(false);

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-stone-50 overflow-y-auto cursor-pointer"
      onClick={() => setShowButton(true)}
    >
      <div className="w-full max-w-sm mb-6 flex justify-center">
         <span className="text-xs font-bold tracking-widest text-stone-400 uppercase">2026 Promise</span>
      </div>

      <div className="w-full max-w-sm p-10 bg-white rounded-[2.5rem] shadow-2xl border border-stone-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
            <svg className="h-24 w-24 text-stone-900" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C11.1216 16 12.017 16.8954 12.017 18V21C12.017 22.1046 11.1216 23 10.017 23H7.017C5.91243 23 5.017 22.1046 5.017 21ZM16.017 14L16.017 11C16.017 9.89543 16.9124 9 18.017 9H21.017V14H16.017ZM7.017 14L7.017 11C7.017 9.89543 7.91243 9 9.017 9H12.017V14H7.017Z" />
            </svg>
        </div>

        <p className="font-serif text-3xl leading-relaxed text-stone-800 text-center mb-8">
          &ldquo;{verse.text}&rdquo;
        </p>
        
        <div className="flex flex-col items-center space-y-4">
          <div className="h-px w-12 bg-stone-200"></div>
          <h3 className="text-stone-500 font-bold text-sm tracking-widest text-center uppercase">
            {verse.reference}
          </h3>
        </div>
      </div>

      <div className={`mt-12 w-full max-w-xs transition-all duration-700 ease-out transform ${showButton ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'}`}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onShuffleAgain();
          }}
          className="w-full py-4 px-8 bg-white border-2 border-stone-800 text-stone-800 rounded-2xl font-bold shadow-lg hover:bg-stone-50 transition-all active:scale-95 flex items-center justify-center space-x-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
          </svg>
          <span>Give me a new verse</span>
        </button>
      </div>
      
      <p className="mt-8 text-stone-400 text-[10px] tracking-widest uppercase text-center font-bold">
        Verse for the year 2026
      </p>
    </div>
  );
};

export default VerseDisplay;
