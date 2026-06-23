import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SlideControls from './components/SlideControls';
import TitleSlide from './slides/TitleSlide';
import ProblemSlide from './slides/ProblemSlide';
import WorkflowSlide from './slides/WorkflowSlide';
import WhyUsSlide from './slides/WhyUsSlide';
import StatsSlide from './slides/StatsSlide';
import TestimonialsSlide from './slides/TestimonialsSlide';
import CtaSlide from './slides/CtaSlide';

const SLIDE_LABELS = [
  "Introduction",
  "Where MINT Helps",
  "Workflow",
  "Vision Models",
  "Performance Specs",
  "Impact & ROI",
  "Next Steps"
];

const slideVariants = {
  enter: {
    opacity: 0,
    scale: 0.99,
  },
  center: {
    opacity: 1,
    scale: 1,
  },
  exit: {
    opacity: 0,
    scale: 1.01,
  },
};

const slideTransition = {
  duration: 0.5,
  ease: "easeInOut",
} as const;

export default function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  
  const isLockedRef = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const changeSlide = (newIndex: number, dir: number) => {
    if (isLockedRef.current) return;
    if (newIndex < 0 || newIndex >= SLIDE_LABELS.length) return;

    isLockedRef.current = true;
    setDirection(dir);
    setSlideIndex(newIndex);

    // 800ms cooldown as requested by the prompt
    setTimeout(() => {
      isLockedRef.current = false;
    }, 800);
  };

  // Automatically focus container on mount and slide change for solid keyboard navigation
  useEffect(() => {
    const focusTimer = setTimeout(() => {
      containerRef.current?.focus();
    }, 100);
    return () => clearTimeout(focusTimer);
  }, [slideIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeElement = document.activeElement;
      // Allow keyboard navigation if focused somewhere on body/container, but not inside a textarea/input
      if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA')) {
        return;
      }

      if (isLockedRef.current) return;

      const key = e.key;
      if (key === 'ArrowRight' || key === 'ArrowDown' || key === ' ') {
        e.preventDefault();
        changeSlide(slideIndex + 1, 1);
      } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
        e.preventDefault();
        changeSlide(slideIndex - 1, -1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [slideIndex]);

  // Wheel scroll navigation
  const handleWheel = (e: React.WheelEvent) => {
    if (isLockedRef.current) return;
    
    // Check if the scroll event occurred inside a container that can scroll vertically
    let target = e.target as HTMLElement | null;
    while (target && target !== e.currentTarget) {
      const isScrollable = target.scrollHeight > target.clientHeight;
      const overflowStyle = window.getComputedStyle(target).overflowY;
      const hasSecondaryScroll = overflowStyle === 'auto' || overflowStyle === 'scroll' || target.classList.contains('overflow-y-auto');
      
      if (isScrollable && hasSecondaryScroll) {
        const scrollTop = target.scrollTop;
        const maxScroll = target.scrollHeight - target.clientHeight;
        const isScrollingDown = e.deltaY > 0;

        if (isScrollingDown && scrollTop < maxScroll - 4) {
          // Allow internal scrolling down
          return;
        } else if (!isScrollingDown && scrollTop > 4) {
          // Allow internal scrolling up
          return;
        }
      }
      target = target.parentElement;
    }
    
    // Threshold of 30px
    if (Math.abs(e.deltaY) > 30) {
      if (e.deltaY > 0) {
        changeSlide(slideIndex + 1, 1);
      } else {
        changeSlide(slideIndex - 1, -1);
      }
    }
  };

  // Touch Swipe navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    if (isLockedRef.current) return;

    const touch = e.changedTouches[0];
    const diffX = touch.clientX - touchStartX.current;
    const diffY = touch.clientY - touchStartY.current;

    const absoluteDiffX = Math.abs(diffX);
    const absoluteDiffY = Math.abs(diffY);

    // Determine strongest slide direction with 60px requirement
    if (absoluteDiffX > absoluteDiffY) {
      if (absoluteDiffX > 60) {
        if (diffX < 0) {
          // swiped left
          changeSlide(slideIndex + 1, 1);
        } else {
          // swiped right
          changeSlide(slideIndex - 1, -1);
        }
      }
    } else {
      if (absoluteDiffY > 60) {
        if (diffY < 0) {
          // swiped up
          changeSlide(slideIndex + 1, 1);
        } else {
          // swiped down
          changeSlide(slideIndex - 1, -1);
        }
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  const renderSlide = (index: number) => {
    switch (index) {
      case 0:
        return <TitleSlide onNext={() => changeSlide(1, 1)} />;
      case 1:
        return <ProblemSlide />;
      case 2:
        return <WorkflowSlide />;
      case 3:
        return <WhyUsSlide />;
      case 4:
        return <StatsSlide />;
      case 5:
        return <TestimonialsSlide />;
      case 6:
        return <CtaSlide />;
      default:
        return null;
    }
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      id="presentation-viewport"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={() => containerRef.current?.focus()}
      className="relative w-screen h-screen overflow-hidden bg-black select-none cursor-default outline-none-important focus:outline-none"
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          id={`slide-wrapper-${slideIndex}`}
          key={slideIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={slideTransition}
          className="absolute inset-0 w-full h-full"
        >
          {renderSlide(slideIndex)}
        </motion.div>
      </AnimatePresence>

      {/* Global Deck Controls HUD */}
      <SlideControls
        currentSlide={slideIndex}
        totalSlides={SLIDE_LABELS.length}
        slideLabels={SLIDE_LABELS}
        onPrev={() => changeSlide(slideIndex - 1, -1)}
        onNext={() => changeSlide(slideIndex + 1, 1)}
        onSelect={(idx) => changeSlide(idx, idx > slideIndex ? 1 : -1)}
      />
    </div>
  );
}
