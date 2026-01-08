"use client";

import { SlideData } from '@/data/slides';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Heart, Camera, MapPin, Utensils, Award, Smile, TrendingUp, Infinity, Play } from 'lucide-react';

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.5 + 0.5, // Staggered start
      duration: 0.6,
      ease: "easeOut" as const
    }
  })
};

const textVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { delay: 0.2, duration: 0.6 }
  }
};

export default function SlideRenderer({ data }: { data: SlideData }) {
  
  // -- COVER SLIDE --
  if (data.type === 'cover') {
    return (
      <div className="h-full flex flex-col justify-center items-center text-center space-y-8">
        <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           transition={{ type: "spring", stiffness: 260, damping: 20 }}
           className="w-32 h-32 bg-pink-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,107,156,0.6)]"
        >
          <Heart className="w-16 h-16 text-white fill-white" />
        </motion.div>
        
        <motion.h1 
          className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-purple-300"
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          {data.title}
        </motion.h1>
        
        <motion.p 
          className="text-2xl font-light text-white/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {data.subtitle}
        </motion.p>
      </div>
    );
  }

  // -- STAT SLIDE --
  if (data.type === 'stat') {
    return (
      <div className="h-full flex flex-col justify-center px-4">
        {data.title && (
          <motion.h2 
            className="text-2xl font-semibold mb-8 text-pink-200"
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            {data.title}
          </motion.h2>
        )}
        
        <motion.div 
          className="text-5xl font-black mb-6 leading-tight tracking-tight"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          {data.stat}
        </motion.div>
        
        {data.extra?.stats && (
           <div className="space-y-6 mb-8">
             {data.extra.stats.map((s, i) => (
               <motion.div 
                 key={i}
                 custom={i}
                 variants={itemVariants}
                 initial="hidden"
                 animate="visible"
               >
                 <div className="text-4xl font-bold">{s.value}</div>
                 <div className="text-xl text-white/60">{s.label}</div>
               </motion.div>
             ))}
           </div>
        )}

        {data.extra?.badge && (
          <motion.div 
            className="self-start bg-yellow-500/20 text-yellow-300 border border-yellow-500/50 px-4 py-2 rounded-full font-bold mb-6 flex items-center gap-2"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {data.extra.badge}
          </motion.div>
        )}

        <motion.p 
          className="text-xl italic text-white/80 border-l-4 border-pink-500 pl-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
        >
          {data.text}
        </motion.p>

        {data.extra?.tag && (
          <motion.div
            className="mt-4 text-purple-400 font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {data.extra.tag}
          </motion.div>
        )}
      </div>
    );
  }

  // -- PERSONA SLIDE --
  if (data.type === 'persona') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center">
        <motion.h3 
           className="text-xl uppercase tracking-widest text-white/60 mb-10"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
        >
          {data.title}
        </motion.h3>

        <motion.div 
           className="w-full aspect-square max-w-[300px] bg-gradient-to-tr from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-8 shadow-2xl relative overflow-hidden group"
           initial={{ rotateY: 90, opacity: 0 }}
           animate={{ rotateY: 0, opacity: 1 }}
           transition={{ delay: 0.5, duration: 0.8 }}
        >
           {/* Card content */}
           <div className="absolute inset-0 bg-black/20" />
           <motion.h1 
             className="text-4xl font-black text-white relative z-10 p-4"
             initial={{ scale: 0.5, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ delay: 1.2, type: "spring" }}
           >
             {data.extra?.revealText}
           </motion.h1>
        </motion.div>

        <motion.p 
          className="text-lg text-white/80 max-w-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
        >
          {data.text}
        </motion.p>
      </div>
    );
  }

  // -- LIST SLIDE --
  if (data.type === 'list') {
    return (
      <div className="h-full flex flex-col pt-20 px-4">
        <motion.h2 
          className="text-3xl font-bold mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {data.title}
        </motion.h2>

        <div className="space-y-6 flex-1">
          {data.list?.map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-4 text-2xl font-medium"
            >
              <span className="text-pink-500 font-bold">{i + 1}</span>
              <span>{item}</span>
            </motion.div>
          ))}
        </div>

        {data.extra?.honorableMention && (
          <motion.div 
            className="mt-8 text-sm text-white/60 p-4 bg-white/5 rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: (data.list?.length || 0) * 0.5 + 1 }}
          >
            <p>{data.extra.honorableMention}</p>
            {data.extra.tinyLine && <p className="text-xs mt-1 italic opacity-50">{data.extra.tinyLine}</p>}
          </motion.div>
        )}
        
        {data.text && (
           <motion.p 
             className="mt-8 text-lg italic text-white/80"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: (data.list?.length || 0) * 0.5 + 1 }}
           >
             {data.text}
           </motion.p>
        )}
      </div>
    );
  }

  // -- COMPARISON SLIDE --
  if (data.type === 'comparison') {
    return (
      <div className="h-full flex flex-col pt-20 px-4 items-center">
        <motion.h2 className="text-3xl font-bold mb-12">{data.title}</motion.h2>
        
        <div className="flex w-full items-end justify-between gap-4 h-64 mb-8">
           {/* Left Bar */}
           <div className="flex-1 flex flex-col items-center justify-end h-full">
              <motion.div 
                className="text-2xl font-bold mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {data.leftStat?.value}
              </motion.div>
              <motion.div 
                className="w-full bg-gray-700 rounded-t-lg relative"
                initial={{ height: 0 }}
                animate={{ height: "10%" }} 
                transition={{ delay: 0.2, duration: 1 }}
              />
              <p className="mt-4 font-semibold text-white/70">{data.leftStat?.label}</p>
           </div>

           {/* Right Bar */}
           <div className="flex-1 flex flex-col items-center justify-end h-full relative">
              {data.rightStat?.isWinner && (
                 <motion.div 
                   className="absolute -top-12 z-10"
                   initial={{ scale: 0 }}
                   animate={{ scale: 1 }}
                   transition={{ delay: 1.5, type: 'spring' }}
                 >
                   <Award className="w-10 h-10 text-yellow-400 fill-yellow-400" />
                 </motion.div>
              )}
              <motion.div 
                className="text-2xl font-bold mb-2 text-pink-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                {data.rightStat?.value}
              </motion.div>
              <motion.div 
                className="w-full bg-pink-500 rounded-t-lg"
                initial={{ height: 0 }}
                animate={{ height: "100%" }} 
                transition={{ delay: 0.5, duration: 1 }}
              />
              <p className="mt-4 font-semibold text-white/70">{data.rightStat?.label}</p>
              {data.extra?.badge && (
                <motion.div 
                  className="absolute top-1/3 text-xs bg-yellow-500 text-black font-bold px-2 py-1 rounded rotate-12"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.8 }}
                >
                  {data.extra.badge}
                </motion.div>
              )}
           </div>
        </div>
      </div>
    );
  }
  
  // -- TEXT ONLY / DEFAULT --
  if (data.type === 'text' || data.type === 'final') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center px-6">
        {data.title && (
          <motion.h1 
            className="text-4xl font-bold mb-8 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {data.title}
          </motion.h1>
        )}
        <motion.p 
          className="text-2xl font-light text-white/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {data.text}
        </motion.p>
      </div>
    );
  }

  // -- FUTURE SLIDE --
  if (data.type === 'future') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center">
         <motion.h2 
           className="text-2xl font-medium mb-12 text-white/80"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
         >
           {data.text}
         </motion.h2>

         <motion.div
           className="text-9xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500"
           initial={{ scale: 0, opacity: 0, rotate: -180 }}
           animate={{ scale: 1.5, opacity: 1, rotate: 0 }}
           transition={{ delay: 1, duration: 1.5, type: "spring" }}
         >
           {data.extra?.revealText}
         </motion.div>
      </div>
    );
  }

  return <div>Slide Type Not Supported: {data.type}</div>;
}
