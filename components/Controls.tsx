import React, { useState, useEffect, useRef } from 'react';
import { SpeedLevel } from '../types';

interface ControlsProps {
  currentSpeed: SpeedLevel;
  setSpeed: (speed: SpeedLevel) => void;
}

const Controls: React.FC<ControlsProps> = ({ currentSpeed, setSpeed }) => {
  const [isVisible, setIsVisible] = useState(true);
  const timeoutRef = useRef<number | null>(null);

  const speeds: SpeedLevel[] = [1, 2, 3, 4, 5];

  const speedLabels: Record<SpeedLevel, string> = {
    1: '靜止 (Stillness)',
    2: '漂浮 (Drift)',
    3: '流動 (Flow)',
    4: '加速 (Speed)',
    5: '穿梭 (Warp)',
  };

  // Auto-hide controls after 3 seconds of inactivity
  useEffect(() => {
    const resetTimer = () => {
      setIsVisible(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setIsVisible(false), 3000);
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('touchstart', resetTimer);
    window.addEventListener('click', resetTimer);

    // Initial timer
    resetTimer();

    return () => {
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('touchstart', resetTimer);
      window.removeEventListener('click', resetTimer);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`absolute bottom-0 left-0 right-0 p-8 z-10 flex flex-col items-center justify-end transition-opacity duration-1000 ease-in-out ${
        isVisible ? 'opacity-100' : 'opacity-0 hover:opacity-100'
      }`}
    >
      <div className="bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 md:px-8 md:py-6 shadow-2xl shadow-blue-900/20">
        <h1 className="text-slate-300 text-xs font-light text-center mb-4 tracking-[0.2em] uppercase">
          冥想速度控制 (Meditation Pace)
        </h1>
        
        <div className="flex items-center gap-3 md:gap-6">
          {speeds.map((level) => (
            <button
              key={level}
              onClick={() => setSpeed(level)}
              className={`
                relative group flex flex-col items-center justify-center
                w-10 h-10 md:w-12 md:h-12 rounded-full border transition-all duration-300
                ${
                  currentSpeed === level
                    ? 'bg-white border-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.5)]'
                    : 'bg-transparent border-slate-500 text-slate-400 hover:border-slate-300 hover:text-slate-200 hover:scale-105'
                }
              `}
              aria-label={`Speed level ${level}`}
            >
              <span className={`text-sm md:text-base font-medium ${currentSpeed === level ? 'text-black' : 'text-current'}`}>
                {level}
              </span>
              
              {/* Tooltip/Label */}
              <span className="absolute -top-8 text-[10px] md:text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 bg-black/80 px-2 py-1 rounded pointer-events-none">
                {speedLabels[level]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Controls;