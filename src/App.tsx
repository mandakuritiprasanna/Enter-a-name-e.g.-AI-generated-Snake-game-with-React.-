import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Gamepad2, Compass, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-hidden">
      {/* Background Grid & Scanline */}
      <div className="scanline" />
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
             backgroundSize: '40px 40px'
           }} 
      />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
         <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px]" />
         <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-magenta-500/5 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
            <Activity className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter uppercase leading-none">
              NEON<span className="text-cyan-400">BEATS</span>
            </h1>
            <p className="text-[10px] font-mono text-white/40 tracking-[0.2em] uppercase">Synthwave Audio Terminal</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { icon: Gamepad2, label: 'Arcade' },
            { icon: Compass, label: 'Explore' },
          ].map((item, i) => (
            <button key={i} className="flex items-center gap-2 text-xs font-bold tracking-widest text-white/50 hover:text-cyan-400 transition-colors uppercase">
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
           <div className="text-right hidden sm:block">
              <div className="text-[10px] font-mono text-white/30 uppercase">System Status</div>
              <div className="text-xs font-mono text-green-400 flex items-center justify-end gap-1">
                 <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                 OPERATIONAL
              </div>
           </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-[calc(100vh-100px)] p-6 lg:p-12 gap-12 max-w-7xl mx-auto">
        
        {/* Left Side: Game Status & Info - Visible on Desktop */}
        <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="hidden xl:flex flex-col gap-6 w-64"
        >
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
            <h4 className="text-xs font-mono text-cyan-400 mb-2 uppercase tracking-widest underline underline-offset-4">Instructions</h4>
            <ul className="text-[11px] font-mono leading-relaxed text-white/60 space-y-2">
              <li>• USE ARROW KEYS TO MOVE</li>
              <li>• CONSUME MAGENTA NODES</li>
              <li>• AVOID WALL COLLISIONS</li>
              <li>• BEAT THE HIGH SCORE</li>
            </ul>
          </div>
          
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
               <h4 className="text-xs font-mono text-magenta-400 mb-2 uppercase tracking-widest underline underline-offset-4">Audio Feed</h4>
               <div className="flex flex-col gap-2">
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                     <motion.div 
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="h-full w-24 bg-magenta-500" 
                     />
                  </div>
                  <div className="text-[10px] font-mono text-white/30">VISUALIZER ACTIVE: V0.92b</div>
               </div>
          </div>
        </motion.div>

        {/* Center: Game Area */}
        <motion.section 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex-1 flex justify-center items-center"
        >
          <SnakeGame />
        </motion.section>

        {/* Right Side: Music Player */}
        <motion.section 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-full lg:w-auto flex justify-center"
        >
          <MusicPlayer />
        </motion.section>

      </main>

      {/* Footer Info */}
      <footer className="fixed bottom-0 left-0 w-full px-8 py-4 flex items-center justify-between text-[10px] font-mono text-white/20 z-10">
         <div>TERMINAL NODE: 0x7F2A_991</div>
         <div className="flex gap-4">
            <span>BITRATE: 320KBPS</span>
            <span>LATENCY: 14MS</span>
            <span>ENCODING: NEURAL_WAVE</span>
         </div>
      </footer>
    </div>
  );
}
