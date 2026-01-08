"use client";

import { SlideData } from '@/data/slides';
import { motion, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Heart, Award } from 'lucide-react';

// Creative transitions
const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(10px)', scale: 0.95 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      delay,
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

const slideUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 1,
      type: "spring",
      damping: 20,
      stiffness: 100
    }
  })
};

const popIn: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay,
      type: "spring",
      stiffness: 260,
      damping: 20
    }
  })
};

// Advanced Text Animation (Word/Letter Stagger)
const sentenceVariants = {
  hidden: { opacity: 1 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { 
      delayChildren: delay, 
      staggerChildren: 0.08 
    }
  })
};

const letterVariants = {
  hidden: { opacity: 0, y: 20, rotateX: 90 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: "spring" as const, damping: 12, stiffness: 200 }
  }
};

const AnimatedText = ({ text, className, delay = 0 }: { text: string, className?: string, delay?: number }) => {
  // Split by words first to keep them together, or characters for cooler effect.
  // Let's do words to be safe with wrapping.
  const words = text.split(" ");
  
  return (
    <motion.div 
      className={cn("flex flex-wrap justify-center gap-x-2 gap-y-1 perspective-1000", className)}
      variants={sentenceVariants}
      initial="hidden"
      animate="visible"
      custom={delay}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={letterVariants} className="inline-block transform-style-3d">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default function SlideRenderer({ data }: { data: SlideData }) {
  
  // -- COVER SLIDE --
  if (data.type === 'cover') {
    return (
      <div className="h-full flex flex-col justify-center items-center text-center space-y-12">
        <motion.div
           variants={popIn}
           custom={0.5}
           initial="hidden"
           animate="visible"
           className="w-40 h-40 bg-pink-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(255,107,156,0.8)]"
        >
          <Heart className="w-20 h-20 text-white fill-white" />
        </motion.div>
        
        {data.title && (
          <AnimatedText 
            text={data.title} 
            className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 leading-tight"
            delay={1.2}
          />
        )}
        
        <motion.p 
          className="text-3xl font-light text-white/90 tracking-wide"
          variants={slideUp}
          custom={2.5}
          initial="hidden"
          animate="visible"
        >
          {data.subtitle}
        </motion.p>
      </div>
    );
  }

  // -- STAT SLIDE --
  if (data.type === 'stat') {
    const isLongStat = (data.stat?.length || 0) > 20;

    return (
      <div className="h-full flex flex-col justify-center px-4">
        {data.title && (
          <motion.h2 
            className="text-3xl font-bold mb-10 text-pink-200"
            variants={slideUp}
            custom={0.5}
            initial="hidden"
            animate="visible"
          >
            {data.title}
          </motion.h2>
        )}
        
        {data.stat && (
          <div className="mb-8 drop-shadow-lg">
             <AnimatedText 
               text={data.stat}
               className={cn("font-black leading-tight tracking-tight text-white", isLongStat ? "text-4xl" : "text-6xl")}
               delay={data.title ? 1.5 : 0.5}
             />
          </div>
        )}
        
        {data.extra?.stats && (
           <div className="space-y-8 mb-10">
             {data.extra.stats.map((s, i) => (
               <motion.div 
                 key={i}
                 variants={slideUp}
                 custom={2 + i * 0.8}
                 initial="hidden"
                 animate="visible"
               >
                 <div className="text-5xl font-bold mb-2">{s.value}</div>
                 <div className="text-2xl text-white/60">{s.label}</div>
               </motion.div>
             ))}
           </div>
        )}

        {data.extra?.badge && (
          <motion.div 
            className="self-start bg-yellow-500/20 text-yellow-300 border border-yellow-500/50 px-6 py-3 rounded-full font-bold mb-8 flex items-center gap-2 text-lg shadow-lg shadow-yellow-500/10"
            variants={popIn}
            custom={3}
            initial="hidden"
            animate="visible"
          >
            {data.extra.badge}
          </motion.div>
        )}

        <motion.p 
          className="text-2xl italic text-white/80 border-l-4 border-pink-500 pl-6 py-2"
          variants={slideUp}
          custom={2.5 + (data.extra?.stats?.length || 0) * 0.5}
          initial="hidden"
          animate="visible"
        >
          {data.text}
        </motion.p>

        {data.extra?.tag && (
          <motion.div
            className="mt-6 text-purple-400 font-mono text-xl"
            variants={blurIn}
            custom={4}
            initial="hidden"
            animate="visible"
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
           className="text-2xl uppercase tracking-[0.2em] text-white/60 mb-12"
           variants={blurIn}
           custom={0.5}
           initial="hidden"
           animate="visible"
        >
          {data.title}
        </motion.h3>

        <motion.div 
           className="w-full aspect-square max-w-[320px] bg-gradient-to-tr from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center mb-10 shadow-2xl relative overflow-hidden group border border-white/10"
           initial={{ rotateY: 90, opacity: 0 }}
           animate={{ rotateY: 0, opacity: 1 }}
           transition={{ delay: 1.5, duration: 1.2, type: "spring", bounce: 0.4 }}
        >
           <div className="absolute inset-0 bg-black/20" />
           {/* Replace simple text with animated text inside the card */}
           <div className="relative z-10 p-4">
              <AnimatedText 
                 text={data.extra?.revealText || ""}
                 className="text-5xl font-black text-white leading-snug"
                 delay={2.5}
              />
           </div>
        </motion.div>

        <motion.p 
          className="text-xl text-white/80 max-w-sm font-medium"
          variants={slideUp}
          custom={3.5}
          initial="hidden"
          animate="visible"
        >
          {data.text}
        </motion.p>
      </div>
    );
  }

  // -- LIST SLIDE --
  if (data.type === 'list') {
    // We want to DISPLAY 1, 2, 3 (top to bottom)
    // But REVEAL 3, 2, 1 (Rank 3 first, Rank 1 last)
    
    // Normal order for rendering: [Rank 1, Rank 2, Rank 3] (from data.list)
    const listItems = data.list || [];
    const totalItems = listItems.length;

    return (
      <div className="h-full flex flex-col pt-24 px-6">
        <motion.h2 
          className="text-4xl font-black mb-12"
          variants={slideUp}
          custom={0.5}
          initial="hidden"
          animate="visible"
        >
          {data.title}
        </motion.h2>

        <div className="space-y-8 flex-1">
          {listItems.map((item, i) => {
            const rank = i + 1;
            // Delay logic:
            // i=0 (Rank 1): Should reveal LAST. Delay = Base + (Total - 1 - i) * Step? No.
            // We want Rank 3 (index 2) to reveal FIRST.
            // We want Rank 1 (index 0) to reveal LAST.
            
            // index 2 -> delay small
            // index 0 -> delay large
            // delay = Base + (totalItems - 1 - i) * step
            
            // Example: Total 3.
            // i=2: (3-1-2) = 0 * step. (Earliest)
            // i=0: (3-1-0) = 2 * step. (Latest)
            
            const delay = 1.5 + (totalItems - 1 - i) * 1.5;

            return (
              <motion.div
                key={item}
                variants={slideUp}
                custom={delay} 
                initial="hidden"
                animate="visible"
                className="flex items-center gap-6 text-3xl font-bold"
              >
                <span className="text-pink-500 text-4xl w-12 text-right">{rank}</span>
                <span className="text-white/90">{item}</span>
              </motion.div>
            );
          })}
        </div>

        {data.extra?.honorableMention && (
          <motion.div 
            className="mt-10 text-lg text-white/70 p-6 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm"
            variants={blurIn}
            custom={1.5 + totalItems * 1.5 + 1}
            initial="hidden"
            animate="visible"
          >
            <p className="font-semibold">{data.extra.honorableMention}</p>
            {data.extra.tinyLine && <p className="text-sm mt-2 italic opacity-50">{data.extra.tinyLine}</p>}
          </motion.div>
        )}
        
        {data.text && (
           <motion.p 
             className="mt-10 text-xl italic text-white/80"
             variants={slideUp}
             custom={1.5 + totalItems * 1.5 + 1}
             initial="hidden"
             animate="visible"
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
      <div className="h-full flex flex-col pt-24 px-6 items-center">
        <motion.h2 
          className="text-4xl font-bold mb-16"
          variants={blurIn}
          custom={0.5}
          initial="hidden"
          animate="visible"
        >
          {data.title}
        </motion.h2>
        
        <div className="flex w-full items-end justify-between gap-8 h-80 mb-10">
           {/* Left Bar */}
           <div className="flex-1 flex flex-col items-center justify-end h-full">
              <motion.div 
                className="text-3xl font-bold mb-4"
                variants={popIn}
                custom={2}
                initial="hidden"
                animate="visible"
              >
                {data.leftStat?.value}
              </motion.div>
              <motion.div 
                className="w-full bg-gray-700/80 rounded-t-2xl relative backdrop-blur-sm"
                initial={{ height: 0 }}
                animate={{ height: "10%" }} 
                transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
              />
              <motion.p 
                className="mt-6 text-xl font-bold text-white/70"
                variants={slideUp}
                custom={2.5}
                initial="hidden"
                animate="visible"
              >
                {data.leftStat?.label}
              </motion.p>
           </div>

           {/* Right Bar */}
           <div className="flex-1 flex flex-col items-center justify-end h-full relative">
              {data.rightStat?.isWinner && (
                 <motion.div 
                   className="absolute -top-20 z-10"
                   variants={popIn}
                   custom={4}
                   initial="hidden"
                   animate="visible"
                 >
                   <Award className="w-16 h-16 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                 </motion.div>
              )}
              <motion.div 
                className="text-3xl font-bold mb-4 text-pink-400"
                variants={popIn}
                custom={3.5}
                initial="hidden"
                animate="visible"
              >
                {data.rightStat?.value}
              </motion.div>
              <motion.div 
                className="w-full bg-pink-500 rounded-t-2xl shadow-[0_0_30px_rgba(236,72,153,0.3)]"
                initial={{ height: 0 }}
                animate={{ height: "100%" }} 
                transition={{ delay: 1.5, duration: 2, ease: "circOut" }}
              />
              <motion.p 
                className="mt-6 text-xl font-bold text-white/70"
                variants={slideUp}
                custom={4}
                initial="hidden"
                animate="visible"
              >
                {data.rightStat?.label}
              </motion.p>
              {data.extra?.badge && (
                <motion.div 
                  className="absolute top-1/3 text-sm bg-yellow-500 text-black font-bold px-3 py-2 rounded-lg rotate-12 shadow-xl whitespace-nowrap"
                  variants={popIn}
                  custom={5}
                  initial="hidden"
                  animate="visible"
                >
                  {data.extra.badge}
                </motion.div>
              )}
           </div>
        </div>
      </div>
    );
  }
  
  // -- FINAL SLIDE --
  if (data.type === 'final') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center px-6 relative">
        {/* Background explosion for final slide */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 1.2], opacity: [0, 0.4, 0.2] }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="text-pink-600/30"
           >
              {/* Reduced size to prevent clipping issues on some screens, or rely on flex center */}
              <Heart size={300} fill="currentColor" />
           </motion.div>
        </div>

        <div className="relative z-10">
          <AnimatedText 
            text={data.title || ""}
            className="text-6xl font-black mb-12 leading-tight drop-shadow-[0_0_25px_rgba(236,72,153,0.8)]"
            delay={0.5}
          />
        </div>
        
        {data.text && (
           <motion.p 
             className="text-3xl font-light text-white/90 leading-relaxed relative z-10"
             variants={slideUp}
             custom={2}
             initial="hidden"
             animate="visible"
           >
             {data.text}
           </motion.p>
        )}
      </div>
    );
  }

  // -- TEXT ONLY --
  if (data.type === 'text') {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center px-6">
        {data.title && (
          <AnimatedText 
            text={data.title}
            className="text-5xl font-black mb-12 leading-tight"
            delay={0.5}
          />
        )}
        <motion.p 
          className="text-3xl font-light text-white/90 leading-relaxed"
          variants={slideUp}
          custom={2}
          initial="hidden"
          animate="visible"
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
           className="text-3xl font-medium mb-16 text-white/80"
           variants={blurIn}
           custom={0.5}
           initial="hidden"
           animate="visible"
         >
           {data.text}
         </motion.h2>

         <motion.div
           className="text-[10rem] font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 leading-none filter drop-shadow-[0_0_30px_rgba(236,72,153,0.5)]"
           initial={{ scale: 0, opacity: 0 }}
           animate={{ 
             scale: [1, 1.1, 1], // Subtle pulse
             opacity: 1,
             // Removed rotation loop, kept color shift/glow
             filter: [
               "hue-rotate(0deg) drop-shadow(0 0 30px rgba(236,72,153,0.5))",
               "hue-rotate(45deg) drop-shadow(0 0 50px rgba(236,72,153,0.8))",
               "hue-rotate(0deg) drop-shadow(0 0 30px rgba(236,72,153,0.5))"
             ]
           }}
           transition={{ 
             delay: 3.5, // Increased delay significantly
             duration: 4, 
             times: [0, 0.5, 1],
             repeat: Number.POSITIVE_INFINITY,
             repeatDelay: 0
           }}
         >
           {data.extra?.revealText}
         </motion.div>
      </div>
    );
  }

  return <div>Slide Type Not Supported: {data.type}</div>;
}
