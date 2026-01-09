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
      staggerChildren: 0.05 
    }
  })
};

const wordVariants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { 
      duration: 0.8,
      ease: [0.2, 0.65, 0.3, 0.9] as const
    }
  }
};

const AnimatedText = ({ text, className, delay = 0, center = true }: { text: string, className?: string, delay?: number, center?: boolean }) => {
  const words = text.split(" ");
  
  return (
    <motion.div 
      className={cn("flex flex-wrap gap-x-2 gap-y-1", center ? "justify-center" : "justify-start", className)}
      variants={sentenceVariants}
      initial="hidden"
      animate="visible"
      custom={delay}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={wordVariants} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

// Reusable Image Component
const SlideImage = ({ src, className, delay = 0.5, objectFit = 'cover', borderStyle = 'default' }: { src: string, className?: string, delay?: number, objectFit?: 'cover' | 'contain', borderStyle?: 'default' | 'tight' }) => {
  const isTight = borderStyle === 'tight';

  return (
    <motion.div
      className={cn(
        "relative rounded-2xl overflow-hidden shadow-2xl mx-auto",
        borderStyle === 'default' ? "border-4 border-white/10 bg-black/20" : "border-2 border-white/20",
        // If tight, we want inline-flex or w-fit so it hugs the image.
        isTight ? "w-fit bg-transparent" : "",
        className
      )}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: "easeOut" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src={src} 
        alt="Slide Content" 
        className={cn(
          isTight ? "h-full w-auto" : "w-full h-full",
          objectFit === 'contain' ? 'object-contain' : 'object-cover'
        )} 
      />
    </motion.div>
  );
};

export default function SlideRenderer({ data }: { data: SlideData }) {
  const content = renderSlideContent(data);

  return (
    <div className="h-full w-full relative overflow-hidden">
      <div className="relative z-10 h-full w-full">
        {content}
      </div>
    </div>
  );
}

function renderSlideContent(data: SlideData) {
  // -- COVER SLIDE --
  if (data.type === 'cover') {
    return (
      <div className="h-full flex flex-col justify-center items-center text-center space-y-8 px-6">
        <motion.div
           variants={popIn}
           custom={0.5}
           initial="hidden"
           animate="visible"
           className="w-32 h-32 bg-pink-500 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(255,107,156,0.8)]"
        >
          <Heart className="w-16 h-16 text-white fill-white" />
        </motion.div>
        
        {/* Reverted to motion.h1 to preserve gradient text */}
        {data.title && (
          <motion.h1 
            className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 leading-tight"
            variants={blurIn}
            custom={1.2}
            initial="hidden"
            animate="visible"
          >
            {data.title}
          </motion.h1>
        )}
        
        <motion.p 
          className="text-2xl font-light text-white/90 tracking-wide"
          variants={slideUp}
          custom={2.0}
          initial="hidden"
          animate="visible"
        >
          {data.subtitle}
        </motion.p>

        {data.image && (
          <SlideImage 
            src={data.image} 
            className="w-full max-w-xs aspect-[4/5] mt-4 rotate-3"
            delay={2.5}
          />
        )}
      </div>
    );
  }

  // -- STAT SLIDE --
  if (data.type === 'stat') {
    const isLongStat = (data.stat?.length || 0) > 25; 

    return (
      <div className="h-full flex flex-col justify-center px-6 items-start text-left">
        {data.title && (
          <motion.h2 
            className="text-3xl font-bold mb-6 text-pink-200"
            variants={slideUp}
            custom={0.5}
            initial="hidden"
            animate="visible"
          >
            {data.title}
          </motion.h2>
        )}
        
        {data.stat && (
          <div className="mb-6 drop-shadow-lg w-full">
             <AnimatedText 
               text={data.stat}
               className={cn("font-black leading-tight tracking-tight text-white", isLongStat ? "text-5xl" : "text-7xl")}
               delay={data.title ? 1.0 : 0.5}
               center={false} // Left align
             />
          </div>
        )}
        
        {data.extra?.stats && (
           <div className="space-y-6 mb-6 w-full">
             {data.extra.stats.map((s, i) => (
               <motion.div 
                 key={i}
                 variants={slideUp}
                 custom={1.5 + i * 0.5} 
                 initial="hidden"
                 animate="visible"
               >
                 <div className="text-5xl font-bold mb-1">{s.value}</div>
                 <div className="text-2xl text-white/60">{s.label}</div>
               </motion.div>
             ))}
           </div>
        )}

        {data.extra?.badge && (
          <motion.div 
            className="self-start bg-yellow-500/20 text-yellow-300 border border-yellow-500/50 px-4 py-2 rounded-full font-bold mb-6 flex items-center gap-2 text-lg shadow-lg shadow-yellow-500/10"
            variants={popIn}
            custom={2.0}
            initial="hidden"
            animate="visible"
          >
            {data.extra.badge}
          </motion.div>
        )}

        {/* Image Placement for Stats */}
        {data.image && (
          <SlideImage 
            src={data.image} 
            className="w-full max-w-sm h-64 mb-6 self-center"
            delay={2.5}
          />
        )}

        <motion.p 
          className="text-xl italic text-white/80 border-l-4 border-pink-500 pl-4 py-2"
          variants={slideUp}
          custom={3.0}
          initial="hidden"
          animate="visible"
        >
          {data.text}
        </motion.p>

        {data.extra?.tag && (
          <motion.div
            className="mt-4 text-purple-400 font-mono text-lg"
            variants={blurIn}
            custom={3.5}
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
      <div className="h-full flex flex-col items-center justify-center text-center px-6">
        <motion.h3 
           className="text-2xl uppercase tracking-[0.2em] text-white/60 mb-8"
           variants={blurIn}
           custom={0.5}
           initial="hidden"
           animate="visible"
        >
          {data.title}
        </motion.h3>

        <motion.div 
           className="h-[55vh] w-auto rounded-3xl mb-8 shadow-2xl relative overflow-hidden group border-2 border-white/20 mx-auto inline-block"
           initial={{ rotateY: 90, opacity: 0 }}
           animate={{ rotateY: 0, opacity: 1 }}
           transition={{ delay: 1.5, duration: 1.2, type: "spring", bounce: 0.4 }}
        >
           {data.image ? (
             // Render Image if available
             // eslint-disable-next-line @next/next/no-img-element
             <img src={data.image} alt="Persona" className="h-full w-auto object-cover" />
           ) : (
             // Default Gradient Card
             <div className="w-[320px] h-[55vh] bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative z-10 p-4">
                  <AnimatedText 
                      text={data.extra?.revealText || ""}
                      className="text-5xl font-black text-white leading-snug"
                      delay={2.5}
                  />
                </div>
             </div>
           )}
           
           {/* If image exists, overlay text at bottom */}
           {data.image && (
             <div className="absolute inset-0 flex items-end justify-center pb-6 bg-gradient-to-t from-black/80 to-transparent">
                <AnimatedText 
                   text={data.extra?.revealText || ""}
                   className="text-4xl font-black text-white leading-snug drop-shadow-md"
                   delay={2.5}
                />
             </div>
           )}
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
    const listItems = data.list || [];

    return (
      <div className="h-full flex flex-col pt-20 px-6">
        <motion.h2 
          className="text-4xl font-black mb-8"
          variants={slideUp}
          custom={0.5}
          initial="hidden"
          animate="visible"
        >
          {data.title}
        </motion.h2>

        {/* Insert Image for List Slide if available */}
        {data.image && (
          <SlideImage 
            src={data.image} 
            className="w-full max-w-xs h-96 mb-6 self-start"
            delay={1.0}
            objectFit="cover" // List images (places) usually look fine with cover, but user asked for "taller". I made container taller.
          />
        )}

        <div className="space-y-6 flex-1">
          {listItems.map((item, i) => {
            const rank = i + 1;
            const delay = 1.5 + i * 1.5;

            return (
              <motion.div
                key={item}
                variants={slideUp}
                custom={delay} 
                initial="hidden"
                animate="visible"
                className="flex items-center gap-4 text-2xl font-bold"
              >
                <span className="text-pink-500 text-3xl w-8 text-right">{rank}</span>
                <span className="text-white/90">{item}</span>
              </motion.div>
            );
          })}
        </div>

        {data.extra?.honorableMention && (
          <motion.div 
            className="mt-6 text-base text-white/70 p-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm"
            variants={blurIn}
            custom={1.5 + listItems.length * 1.5 + 0.5}
            initial="hidden"
            animate="visible"
          >
            <p className="font-semibold">{data.extra.honorableMention}</p>
            {data.extra.tinyLine && <p className="text-sm mt-1 italic opacity-50">{data.extra.tinyLine}</p>}
          </motion.div>
        )}
        
        {data.text && (
           <motion.p 
             className="mt-6 text-lg italic text-white/80"
             variants={slideUp}
             custom={1.5 + listItems.length * 1.5 + 1.0}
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
      <div className="h-full flex flex-col pt-20 px-6 items-center">
        <motion.h2 
          className="text-3xl font-bold mb-8 text-center"
          variants={blurIn}
          custom={0.5}
          initial="hidden"
          animate="visible"
        >
          {data.title}
        </motion.h2>

        {data.image && (
           <SlideImage 
             src={data.image} 
             className="h-[400px] max-w-full mb-8"
             delay={1.0}
             objectFit="contain" // Not used for height but keeping compatible prop
             borderStyle="tight"
           />
        )}
        
        <div className="flex w-full items-end justify-between gap-4 h-64 mb-8">
           {/* Left Bar */}
           <div className="flex-1 flex flex-col items-center justify-end h-full">
              <motion.div 
                className="text-2xl font-bold mb-2"
                variants={popIn}
                custom={2}
                initial="hidden"
                animate="visible"
              >
                {data.leftStat?.value}
              </motion.div>
              <motion.div 
                className="w-full bg-gray-700/80 rounded-t-xl relative backdrop-blur-sm"
                initial={{ height: 0 }}
                animate={{ height: "10%" }} 
                transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
              />
              <motion.p 
                className="mt-4 text-lg font-bold text-white/70"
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
                   className="absolute -top-16 z-10"
                   variants={popIn}
                   custom={4}
                   initial="hidden"
                   animate="visible"
                 >
                   <Award className="w-12 h-12 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                 </motion.div>
              )}
              <motion.div 
                className="text-2xl font-bold mb-2 text-pink-400"
                variants={popIn}
                custom={3.5}
                initial="hidden"
                animate="visible"
              >
                {data.rightStat?.value}
              </motion.div>
              <motion.div 
                className="w-full bg-pink-500 rounded-t-xl shadow-[0_0_30px_rgba(236,72,153,0.3)]"
                initial={{ height: 0 }}
                animate={{ height: "100%" }} 
                transition={{ delay: 1.5, duration: 2, ease: "circOut" }}
              />
              <motion.p 
                className="mt-4 text-lg font-bold text-white/70"
                variants={slideUp}
                custom={4}
                initial="hidden"
                animate="visible"
              >
                {data.rightStat?.label}
              </motion.p>
              {data.extra?.badge && (
                <motion.div 
                  className="absolute top-1/3 text-xs bg-yellow-500 text-black font-bold px-2 py-1 rounded-md rotate-12 shadow-xl whitespace-nowrap"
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
      <div className="h-full flex flex-col items-center justify-center text-center relative w-full overflow-hidden">
        {/* Background explosion for final slide */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 1], opacity: [0, 0.3, 0.15] }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="text-pink-600/30"
           >
              <Heart size={500} fill="currentColor" />
           </motion.div>
        </div>

        <div className="relative z-10 max-w-md">
          <AnimatedText 
            text={data.title || ""}
            className="text-4xl font-black mb-8 leading-tight drop-shadow-[0_0_25px_rgba(236,72,153,0.8)]"
            delay={0.5}
          />
        </div>
        
        {data.text && (
           <motion.p 
             className="text-2xl font-light text-white/90 leading-relaxed relative z-10"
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

        {data.image && (
          <SlideImage 
            src={data.image} 
            className="w-full max-w-md h-64 mb-8"
            delay={1.5}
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
      <div className="h-full flex flex-col items-center justify-center text-center px-6">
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
             opacity: 1, // Fixed opacity
             scale: 1, // Ensure scale stays at 1
             filter: [
               "hue-rotate(0deg) drop-shadow(0 0 30px rgba(236,72,153,0.5))",
               "hue-rotate(45deg) drop-shadow(0 0 50px rgba(236,72,153,0.8))",
               "hue-rotate(0deg) drop-shadow(0 0 30px rgba(236,72,153,0.5))"
             ]
           }}
           transition={{ 
             delay: 3.5, 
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
