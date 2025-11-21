import React, { useState } from 'react';
import StarfieldCanvas from './components/StarfieldCanvas';
import Controls from './components/Controls';
import { SpeedLevel } from './types';

const App: React.FC = () => {
  const [speed, setSpeed] = useState<SpeedLevel>(2);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white font-sans selection:bg-blue-500 selection:text-white">
      {/* Decorative gradient overlay for subtle atmosphere */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-slate-950/0 via-slate-900/10 to-slate-900/30 z-10" />

      {/* Main Canvas */}
      <StarfieldCanvas speedLevel={speed} />

      {/* UI Layer */}
      <Controls currentSpeed={speed} setSpeed={setSpeed} />
      
      {/* Optional: Very subtle vignette */}
      <div className="absolute inset-0 pointer-events-none z-20 shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]" />
    </div>
  );
};

export default App;