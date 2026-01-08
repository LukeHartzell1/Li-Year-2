"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, Circle, Triangle, Hexagon } from 'lucide-react';
import { useEffect, useState } from 'react';

type Theme = 'love' | 'dark' | 'fireworks' | 'geometry' | undefined;

export default function Background({ theme }: { theme: Theme }) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <AnimatePresence mode="wait">
        {theme === 'love' && <LoveBackground key="love" />}
        {theme === 'dark' && <DarkBackground key="dark" />}
        {theme === 'fireworks' && <FireworksBackground key="fireworks" />}
        {theme === 'geometry' && <GeometryBackground key="geometry" />}
      </AnimatePresence>
      
      {/* Base gradient overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-1" />
    </div>
  );
}

function LoveBackground() {
  const [hearts, setHearts] = useState<any[]>([]);
  const [shapes, setShapes] = useState<any[]>([]);

  useEffect(() => {
    setHearts(Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: 0.5 + Math.random(),
      duration: 20 + Math.random() * 20,
      delay: Math.random() * 10
    })));

    setShapes(Array.from({ length: 6 }).map((_, i) => ({
      id: `shape-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 20 + Math.random() * 40,
      duration: 25 + Math.random() * 20,
      delay: Math.random() * 5,
      type: i % 2 === 0 ? 'circle' : 'triangle'
    })));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 bg-gradient-to-br from-pink-900 via-red-950 to-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
    >
      {/* Floating Geometry (Midground) */}
      {shapes.map((s) => (
        <motion.div
          key={s.id}
          className="absolute text-white/5"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          animate={{
            y: [0, -40, 0],
            rotate: [0, 360],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: "linear"
          }}
        >
          {s.type === 'circle' ? <Circle size={s.size} /> : <Triangle size={s.size} />}
        </motion.div>
      ))}

      {/* Hearts (Foreground/Background mix) */}
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-pink-500/20"
          style={{ left: `${h.x}%`, top: `${h.y}%` }}
          animate={{
            y: [0, -150, 0], // Longer travel
            opacity: [0, 1, 0],
            scale: [h.scale, h.scale * 1.2, h.scale]
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: "linear"
          }}
        >
          <Heart fill="currentColor" />
        </motion.div>
      ))}
    </motion.div>
  );
}

function DarkBackground() {
  const [stars, setStars] = useState<any[]>([]);
  const [debris, setDebris] = useState<any[]>([]);

  useEffect(() => {
    setStars(Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 3,
      duration: 3 + Math.random() * 4
    })));

    setDebris(Array.from({ length: 5 }).map((_, i) => ({
      id: `debris-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      rotation: Math.random() * 360,
      duration: 20 + Math.random() * 10
    })));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 bg-gray-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute bg-white rounded-full"
          style={{ 
            left: `${s.x}%`, 
            top: `${s.y}%`,
            width: s.size,
            height: s.size
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2]
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {debris.map((d) => (
        <motion.div
           key={d.id}
           className="absolute border border-white/5 w-12 h-12 rounded-lg"
           style={{ left: `${d.x}%`, top: `${d.y}%` }}
           animate={{ rotate: [0, 360], y: [0, 50, 0] }}
           transition={{ duration: d.duration, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </motion.div>
  );
}

function FireworksBackground() {
  const [fireworks, setFireworks] = useState<any[]>([]);

  useEffect(() => {
    setFireworks(Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      color: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'][Math.floor(Math.random() * 5)],
      delay: Math.random() * 3
    })));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 bg-slate-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {fireworks.map((f) => (
        <motion.div
          key={f.id}
          className="absolute rounded-full blur-xl opacity-30"
          style={{ 
            left: `${f.x}%`, 
            top: `${f.y}%`,
            backgroundColor: f.color,
            width: '10px',
            height: '10px'
          }}
          animate={{
            scale: [0, 25],
            opacity: [1, 0]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: f.delay,
            ease: "easeOut"
          }}
        />
      ))}
    </motion.div>
  );
}

function GeometryBackground() {
  return (
    <motion.div 
      className="absolute inset-0 bg-slate-900 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
       {/* Subtle breathing gradient background (Purple & Green) */}
       
       {/* Purple Orb */}
       <motion.div 
         className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-purple-500/30 rounded-full blur-[100px]"
         animate={{ 
           scale: [1, 1.2, 1], 
           x: [0, 50, 0], 
           y: [0, 30, 0],
           opacity: [0.3, 0.5, 0.3] 
         }}
         transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
       />
       
       {/* Green Orb */}
       <motion.div 
         className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-green-500/20 rounded-full blur-[100px]"
         animate={{ 
           scale: [1, 1.3, 1], 
           x: [0, -50, 0], 
           y: [0, -30, 0],
           opacity: [0.2, 0.4, 0.2]
         }}
         transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
       />
       
       {/* Center Accent */}
       <motion.div 
         className="absolute top-[30%] left-[30%] w-[60%] h-[60%] bg-indigo-500/10 rounded-full blur-[120px]"
         animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
         transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
       />
    </motion.div>
  );
}
