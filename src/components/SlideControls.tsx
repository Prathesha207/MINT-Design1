import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideControlsProps {
  currentSlide: number;
  totalSlides: number;
  slideLabels: string[];
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

export default function SlideControls({
  currentSlide,
  totalSlides,
  slideLabels,
  onPrev,
  onNext,
  onSelect,
}: SlideControlsProps) {
  const padIndex = (idx: number) => String(idx + 1).padStart(2, '0');

  return (
    <div
      id="slide-controls-fixed-bar"
      className="fixed bottom-0 left-0 right-0 z-50 px-4 sm:px-8 lg:px-12 pb-4 sm:pb-6 flex items-center justify-between pointer-events-auto gap-2"
    >
      {/* Left side: slide counter & animated slide label */}
      <div className="flex items-center gap-2.5 sm:gap-4 min-w-0 shrink">
        <span className="text-white/60 text-xs sm:text-sm md:text-base tracking-[0.25em] uppercase font-body font-medium shrink-0 select-none">
          {padIndex(currentSlide)} / {String(totalSlides).padStart(2, '0')}
        </span>
        <div className="w-px h-5 bg-white/20 shrink-0" />
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentSlide}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="text-white/85 text-xs sm:text-sm md:text-base font-body font-medium truncate max-w-[100px] xs:max-w-[150px] sm:max-w-none block whitespace-nowrap"
            >
              {slideLabels[currentSlide]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Right side: dot indicators, divider, and prev/next buttons */}
      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        {/* Dot Indicators */}
        <div className="flex items-center gap-1 sm:gap-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              id={`dot-indicator-btn-${index}`}
              key={index}
              onClick={() => onSelect(index)}
              className={`h-1.5 sm:h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                index === currentSlide
                  ? 'w-8 sm:w-16 md:w-24 bg-white'
                  : 'w-2 sm:w-4 md:w-8 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/20" />

        {/* Prev & Next Buttons */}
        <div className="flex items-center gap-1">
          <button
            id="prev-slide-btn"
            onClick={onPrev}
            disabled={currentSlide === 0}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:pointer-events-none transition-all cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          
          <button
            id="next-slide-btn"
            onClick={onNext}
            disabled={currentSlide === totalSlides - 1}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:pointer-events-none transition-all cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
