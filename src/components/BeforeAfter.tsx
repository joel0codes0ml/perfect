import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, HelpCircle, ArrowLeftRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onTouchStart = () => {
    setIsDragging(true);
  };

  return (
    <section id="before-after" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200/50 -translate-y-1/2 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-green font-mono text-xs font-bold uppercase tracking-widest block">
            Proven Results
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy tracking-tight">
            See the Magic of Wet Extraction
          </h2>
          <p className="text-slate-600">
            Slide the control left and right to witness how our professional machinery pulls ground-in dirt out of fabric fibers, restoring the original look and smell.
          </p>
        </div>

        {/* Slider Container */}
        <div className="max-w-3xl mx-auto">
          <div
            ref={containerRef}
            className="relative h-[300px] sm:h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white select-none cursor-ew-resize bg-slate-900"
            onMouseMove={(e) => {
              if (isDragging) handleMove(e.clientX);
            }}
          >
            {/* 1. "After" State (Clean, sparkling, vibrant base image) */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src="/src/assets/images/sofa_extraction_cleaning_1783489289691.jpg"
                alt="After cleaning: Pristine deep-extracted sofa upholstery"
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              
              {/* Badge Clean */}
              <div className="absolute bottom-6 right-6 bg-brand-green/95 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-md z-20 uppercase tracking-widest flex items-center space-x-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Sanitized After</span>
              </div>
            </div>

            {/* 2. "Before" State (Dusty, dulled using CSS filter overlays) */}
            <div
              className="absolute inset-0 h-full overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="absolute inset-0 w-[300px] sm:w-[760px] h-[300px] sm:h-[450px]">
                {/* Same image but darkened and filtered to look soiled */}
                <img
                  src="/src/assets/images/sofa_extraction_cleaning_1783489289691.jpg"
                  alt="Before cleaning: Soiled, stained, and dusty sofa fibers"
                  className="w-full h-full object-cover pointer-events-none filter brightness-50 contrast-75 saturate-75 sepia-25 grayscale-20"
                  style={{ width: '100%', height: '100%' }}
                  referrerPolicy="no-referrer"
                />
                
                {/* Dirty overlay spots */}
                <div className="absolute inset-0 bg-yellow-900/10 pointer-events-none mix-blend-multiply opacity-40" />
              </div>

              {/* Badge Dirty */}
              <div className="absolute bottom-6 left-6 bg-brand-navy/90 text-slate-300 px-3 py-1.5 rounded-lg text-xs font-bold shadow-md z-20 uppercase tracking-widest flex items-center space-x-1.5 whitespace-nowrap">
                <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
                <span>Soiled Before</span>
              </div>
            </div>

            {/* 3. Sliding Handle Control */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-30"
              style={{ left: `${sliderPosition}%` }}
            >
              <div
                onMouseDown={onMouseDown}
                onTouchStart={onTouchStart}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white hover:bg-brand-green hover:text-white text-brand-navy rounded-full shadow-2xl border-4 border-slate-50 flex items-center justify-center transition-colors cursor-ew-resize"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </div>
            </div>

            {/* Prompt tooltip */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-brand-navy/85 backdrop-blur-xs text-white text-[10px] sm:text-xs px-3.5 py-1.5 rounded-full font-semibold pointer-events-none flex items-center space-x-1.5 shadow-md">
              <span>Drag slider to compare</span>
            </div>
          </div>

          {/* Quick descriptive legend */}
          <div className="mt-8 grid sm:grid-cols-2 gap-4 text-center sm:text-left text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            <div className="p-4 rounded-xl bg-white border border-slate-200/60 shadow-xs">
              <p className="font-bold text-slate-800 mb-1">❌ The Before:</p>
              <p className="leading-relaxed">Embedded pollen, food stains, body oils, and millions of microscopic dust mites thriving in the dark couch fibers.</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200/60 shadow-xs">
              <p className="font-bold text-brand-green mb-1">✓ The After:</p>
              <p className="leading-relaxed">100% extracted dust and water vacuumed away. Safe, sanitized, completely free of odours and safe for infants.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
