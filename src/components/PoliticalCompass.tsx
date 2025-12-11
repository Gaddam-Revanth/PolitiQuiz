"use client";

import { motion } from "framer-motion";

interface PoliticalCompassProps {
  economic: number;
  social: number;
}

export function PoliticalCompass({ economic, social }: PoliticalCompassProps) {
  const x = 50 + (economic / 100) * 50;
  const y = 50 - (social / 100) * 50;

  return (
    <div className="relative w-full max-w-md aspect-square mx-auto">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="authLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="authRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="libLeft" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#16a34a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#16a34a" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="libRight" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#eab308" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#eab308" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="50" height="50" fill="url(#authLeft)" />
        <rect x="50" y="0" width="50" height="50" fill="url(#authRight)" />
        <rect x="0" y="50" width="50" height="50" fill="url(#libLeft)" />
        <rect x="50" y="50" width="50" height="50" fill="url(#libRight)" />

        <line x1="50" y1="0" x2="50" y2="100" stroke="white" strokeWidth="0.5" strokeOpacity="0.5" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeWidth="0.5" strokeOpacity="0.5" />

        <line x1="25" y1="0" x2="25" y2="100" stroke="white" strokeWidth="0.2" strokeOpacity="0.2" />
        <line x1="75" y1="0" x2="75" y2="100" stroke="white" strokeWidth="0.2" strokeOpacity="0.2" />
        <line x1="0" y1="25" x2="100" y2="25" stroke="white" strokeWidth="0.2" strokeOpacity="0.2" />
        <line x1="0" y1="75" x2="100" y2="75" stroke="white" strokeWidth="0.2" strokeOpacity="0.2" />

        <rect x="0" y="0" width="100" height="100" fill="none" stroke="white" strokeWidth="1" strokeOpacity="0.3" />

        <motion.circle
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, cx: x, cy: y }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          r="4"
          fill="white"
          stroke="#8b5cf6"
          strokeWidth="2"
        />
        <motion.circle
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          cx={x}
          cy={y}
          r="4"
          fill="none"
          stroke="white"
          strokeWidth="1"
        />
      </svg>

      <div className="absolute top-2 left-1/2 -translate-x-1/2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
        Authoritarian
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
        Libertarian
      </div>
      <div className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 uppercase tracking-wider writing-vertical">
        Left
      </div>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 uppercase tracking-wider writing-vertical">
        Right
      </div>

      <div className="absolute top-4 left-4 text-[10px] text-red-400 font-medium opacity-70">
        Auth-Left
      </div>
      <div className="absolute top-4 right-4 text-[10px] text-blue-400 font-medium opacity-70">
        Auth-Right
      </div>
      <div className="absolute bottom-4 left-4 text-[10px] text-green-400 font-medium opacity-70">
        Lib-Left
      </div>
      <div className="absolute bottom-4 right-4 text-[10px] text-yellow-400 font-medium opacity-70">
        Lib-Right
      </div>
    </div>
  );
}
