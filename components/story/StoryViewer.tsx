"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { slides } from '@/data/slides';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Background from './Background';
import SlideRenderer from './SlideRenderer';

const STORY_INTERVAL_MS = 10; // Update frequency

export default function StoryViewer() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [isPaused, setIsPaused] = useState(false);
  const [isLongPress, setIsLongPress] = useState(false);
  
  const currentSlide = slides[currentSlideIndex];
  const startTimeRef = useRef<number | null>(null);
  const pausedTimeRef = useRef<number>(0); // Time elapsed before pause
  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Reset progress when slide changes
  useEffect(() => {
    setProgress(0);
    startTimeRef.current = Date.now();
    pausedTimeRef.current = 0;
  }, [currentSlideIndex]);

  // Main timer loop
  useEffect(() => {
    if (isPaused) {
      // When pausing, update pausedTimeRef so we know how much time passed
      if (startTimeRef.current) {
         pausedTimeRef.current += Date.now() - startTimeRef.current;
         startTimeRef.current = null;
      }
      return;
    }

    // When resuming (or starting), set the start time relative to how much was already played
    if (!startTimeRef.current) {
      startTimeRef.current = Date.now();
    }

    const timer = setInterval(() => {
      if (!startTimeRef.current) return;
      
      const now = Date.now();
      const elapsed = now - startTimeRef.current + pausedTimeRef.current;
      const durationMs = currentSlide.duration * 1000;
      
      const newProgress = Math.min((elapsed / durationMs) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        goToNextSlide();
      }
    }, STORY_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isPaused, currentSlide.duration, currentSlideIndex]);

  const goToNextSlide = useCallback(() => {
    setIsPaused(false); // Ensure we unpause if we were paused
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    } else {
      // End of story
      setIsPaused(true);
    }
  }, [currentSlideIndex]);

  const goToPrevSlide = useCallback(() => {
    setIsPaused(false); // Ensure we unpause
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    } else {
      // Restart current slide
      setProgress(0);
      startTimeRef.current = Date.now();
      pausedTimeRef.current = 0;
    }
  }, [currentSlideIndex]);

  // Touch handlers
  const handleTouchStart = () => {
    longPressTimerRef.current = setTimeout(() => {
      setIsPaused(true);
      setIsLongPress(true);
    }, 200); // 200ms threshold for "hold"
  };

  const handleTouchEnd = (e: React.TouchEvent | React.MouseEvent, area: 'left' | 'right' | 'middle') => {
    // Prevent default to avoid double firing (touch + mouse emulation)
    // Note: e.preventDefault() might not be available on React synthetic event or might be passive.
    // Safe approach: check event type.
    
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
    }

    if (isLongPress) {
      setIsPaused(false);
      setIsLongPress(false);
    } else {
      // It was a tap
      if (area === 'left') {
        goToPrevSlide();
      } else if (area === 'right') {
        goToNextSlide();
      }
    }
  };

  // Mouse handlers for desktop testing
  const handleMouseDown = () => handleTouchStart();
  const handleMouseUp = (e: React.MouseEvent, area: 'left' | 'right' | 'middle') => {
    // Only handle mouse events if it's not a touch device trigger?
    // Actually, simple fix: just use onClick for tap, and onMouseDown/TouchStart for hold?
    // But we need to distinguish tap vs hold.
    // The current logic is fine IF we don't attach both touch and mouse listeners to the same element in a way that duplicates.
    // In React, mostly handled. But let's check `StoryViewer` return.
    
    handleTouchEnd(e, area);
  };


  return (
    <div className="relative h-dvh w-full bg-black text-white overflow-hidden select-none touch-none">
      
      {/* Background Layer - passing current theme */}
      <Background theme={currentSlide.theme} />

      {/* Progress Bars */}
      <div className="absolute top-4 left-0 right-0 z-50 flex gap-1 px-2">
        {slides.map((slide, index) => (
          <div key={slide.id} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
             <motion.div 
               className="h-full bg-white"
               initial={{ width: "0%" }}
               animate={{ 
                 width: index < currentSlideIndex ? "100%" : 
                        index === currentSlideIndex ? `${progress}%` : "0%"
               }}
               transition={{ duration: 0, ease: "linear" }}
             />
          </div>
        ))}
      </div>

      {/* Slide Content */}
      <div className={cn("relative z-10 w-full h-full flex items-center justify-center", currentSlide.type === 'final' ? 'p-0' : 'p-6')}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className={cn("w-full h-full flex flex-col", currentSlide.type === 'final' ? 'max-w-full' : 'max-w-md')}
          >
            <SlideRenderer data={currentSlide} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Touch Areas */}
      <div className="absolute inset-0 z-40 flex">
        {/* Left Tap Area */}
        <div 
          className="w-1/3 h-full"
          onPointerDown={handleMouseDown}
          onPointerUp={(e) => handleMouseUp(e, 'left')}
          onContextMenu={(e) => e.preventDefault()}
        />
        
        {/* Right Tap Area */}
        <div 
          className="w-2/3 h-full"
          onPointerDown={handleMouseDown}
          onPointerUp={(e) => handleMouseUp(e, 'right')}
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>

      {/* Intro/Outro overlays or controls could go here */}
    </div>
  );
}
