import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 600); // Small exit buffer
          return 100;
        }
        // Random increment for visual authenticity
        const next = prev + Math.floor(Math.random() * 15) + 5;
        return next > 100 ? 100 : next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070a13] text-white">
      <div className="text-center relative max-w-sm px-6">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-blue-500/10 blur-[80px] rounded-full" />
        
        {/* Logo / Initials */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative text-7xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-sky-400 mb-8 font-display"
        >
          MMK
        </motion.div>

        {/* Dynamic Role Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xs uppercase tracking-[0.25em] text-slate-400 mb-12 font-medium"
        >
          Portfolio Loading
        </motion.div>

        {/* Progress bar container */}
        <div className="w-64 h-[3px] bg-slate-800 rounded-full overflow-hidden mb-4 relative">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
            style={{ width: `${progress}%` }}
            layout
          />
        </div>

        {/* Progress counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm font-mono text-slate-400 tracking-wider"
        >
          {progress}%
        </motion.div>
      </div>
    </div>
  );
}
