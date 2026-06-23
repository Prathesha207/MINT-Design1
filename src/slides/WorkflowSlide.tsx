import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import HlsVideo from '../components/HlsVideo';
import { Upload, Cpu, Play, ChevronDown } from 'lucide-react';
import uploadImage from '../assests/Upload_img.png';
import trainingImage from '../assests/Training_img.png';
import inferenceImage from '../assests/Inference_img.png';

export default function WorkflowSlide() {
  const [activeStep, setActiveStep] = useState(0);

  const cardsData = [
    {
      title: "Upload & Configure",
      body: "Upload your industrial video and define the exact regions MINT should inspect. Draw focused ROI zones around machines, products, or process areas for accurate analysis.",
      includes: ["Video Upload", "ROI Drawing", "Multi-ROI Selection", "Targeted Inspection"],
      imgSrc: uploadImage,
      icon: Upload,
      fallbackText: "Interactive ROI Region Selection Dashboard"
    },
    {
      title: "Train the Model",
      body: "Train MINT using your selected video data and ROI regions. The system learns normal process behavior, motion patterns, and visual flow from your own environment.",
      includes: ["Dataset Preparation", "AI Model Training", "Training Progress", "Model Validation"],
      imgSrc: trainingImage,
      icon: Cpu,
      fallbackText: "Deep Learning Model Optimization Portal"
    },
    {
      title: "Run Inference",
      body: "Analyze uploaded or live video using your trained model. MINT highlights anomalies directly on the video with detection boxes, labels, and real-time status feedback.",
      includes: ["Live Inference", "Anomaly Detection", "Visual Indicators", "Real-Time Alerts"],
      imgSrc: inferenceImage,
      icon: Play,
      fallbackText: "Real-Time Anomaly Stream & Edge Diagnostics"
    }
  ];

  // Framer Motion Animation Variants for Staggered Load
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const handleImgError = (idx: number) => {
    setImgErrors(prev => ({ ...prev, [idx]: true }));
  };

  return (
    <div id="capabilities-slide-container" className="relative w-full h-full overflow-hidden flex flex-col justify-between bg-black text-white">
      {/* Background HLS stream style opacity:0.3 on black background */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none bg-black">
        <HlsVideo
          src="https://stream.mux.com/s8pMcOvMQXc4GD6AX4e1o01xFogFxipmuKltNfSYza0200.m3u8"
          className="w-full h-full object-cover opacity-[0.25]"
        />
      </div>

      {/* Content Container (flex columns for structured vertical placement) */}
      <div className="relative z-10 w-full h-full max-w-6xl mx-auto px-5 md:px-10 lg:px-14 pt-5 sm:pt-6 lg:pt-7 pb-16 sm:pb-20 lg:pb-20 overflow-y-auto scrollbar-none flex flex-col justify-start">
        
        <div className="my-auto w-full flex flex-col gap-4 md:gap-5 lg:gap-6">
          {/* Top Header Section */}
        <div className="flex flex-col text-left w-full">
          <motion.span
            id="capabilities-label"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="slide-badge mb-2"
          >
            Workflow
          </motion.span>
          
          <motion.h2
            id="capabilities-headline"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="slide-heading-hero shrink-0 font-medium font-heading text-white tracking-tight"
          >
            From Video to Intelligence in Three Steps.
          </motion.h2>
        </div>

        {/* Dynamic & Interactive Showcase layout instead of basic cards grid */}
        <div className="w-full mb-2">
          
          {/* Mobile/Tablet Stack (Beautiful, fully-expanded cards with no accordion/toggle, showing all content clearly) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:hidden flex flex-col gap-4 w-full"
          >
            {cardsData.map((card, i) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  id={`capabilities-mobile-card-${i}`}
                  key={i}
                  variants={itemVariants}
                  className="liquid-glass rounded-xl overflow-hidden border border-white/15 bg-black/45 backdrop-blur-md p-4 sm:p-5 flex flex-col gap-4 transition-all duration-300"
                >
                  {/* Card Header */}
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center border bg-white/10 border-white/20 text-white font-body text-xs font-semibold select-none">
                      0{i + 1}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                        <IconComp className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="slide-heading-card text-white">
                        {card.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Paragraph */}
                  <p className="slide-paragraph-body text-white/80 leading-relaxed">
                    {card.body}
                  </p>

                  {/* Image showcase */}
                  <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-neutral-950/80 border border-white/10 shadow-inner flex items-center justify-center p-1">
                    {!imgErrors[i] ? (
                      <img
                        id={`solution-mobile-card-img-${i}`}
                        src={card.imgSrc}
                        alt={card.title}
                        className="w-full h-full object-cover rounded-lg"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() => handleImgError(i)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black/95 flex flex-col items-center justify-center p-6 text-center select-none">
                        <div className="absolute inset-0 opacity-[0.06] pointer-events-none select-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />
                        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-3 shadow-inner">
                          <IconComp className="w-6 h-6 text-white/50" />
                        </div>
                        <span className="text-white/85 font-heading text-sm font-medium tracking-wide mb-1">
                          {card.title}
                        </span>
                        <span className="text-white/30 font-body text-[10px] uppercase tracking-widest max-w-[200px] leading-normal border-t border-white/15 pt-1.5">
                          {card.fallbackText}
                        </span>
                      </div>
                    )}

                    {/* subtle indicator tag in top-right */}
                    <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md rounded-full px-3 py-1 border border-white/10 flex items-center gap-1.5 pointer-events-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-pulse" />
                      <span className="text-[9px] tracking-widest uppercase font-body font-medium text-white/95">
                        PHASE ACTIVE
                      </span>
                    </div>
                  </div>

                  {/* Inclusion/Capabilty Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {card.includes.map((inc, j) => (
                      <span 
                        key={j} 
                        className="text-[10px] sm:text-xs uppercase tracking-wider font-body font-normal text-white bg-white/10 py-1 px-2.5 rounded-md border border-white/5"
                      >
                        {inc}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>


          {/* Desktop Showcase layout (Split-screen index cards transition) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="hidden lg:grid lg:grid-cols-12 gap-6 xl:gap-8 items-start w-full"
          >
            
            {/* Left side (col-span-7): Tall and large visual container with badges at the bottom */}
            <div className="lg:col-span-7 flex flex-col justify-start">
              
              {/* Increased height video preview container (aspect-ratio tailored for a much taller, massive visual canvas) */}
              <div className="relative w-full aspect-[16/9.5] rounded-2xl overflow-hidden bg-neutral-950/60 backdrop-blur border border-white/10 p-2 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.95)] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="relative w-full h-full rounded-xl overflow-hidden bg-neutral-900"
                  >
                    {!imgErrors[activeStep] ? (
                      <img
                        id={`capabilities-active-img`}
                        src={cardsData[activeStep].imgSrc}
                        alt={cardsData[activeStep].title}
                        className="w-full h-full object-cover select-none"
                        referrerPolicy="no-referrer"
                        onError={() => handleImgError(activeStep)}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black/95 flex flex-col items-center justify-center p-8 text-center select-none">
                        {/* Dynamic Interactive SVG HUD Grid Backdrop when SharePoint is blocked */}
                        <div className="absolute inset-0 opacity-[0.08] pointer-events-none select-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                        
                        <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 shadow-inner relative z-10">
                          {(() => {
                            const IconComp = cardsData[activeStep].icon;
                            return <IconComp className="w-7 h-7 text-white/50" />;
                          })()}
                        </div>
                        
                        <span className="text-white font-heading text-xl font-medium tracking-wide mb-2 relative z-10">
                          {cardsData[activeStep].title}
                        </span>
                        
                        <span className="text-white/40 font-body text-xs font-normal max-w-sm uppercase tracking-widest leading-relaxed relative z-10 border-t border-white/10 pt-2.5">
                          {cardsData[activeStep].fallbackText}
                        </span>
                        
                        <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[10px] font-mono text-white/20 select-none">
                          <span>SYSTEM // ACTIVE_STABILIZED_HUD</span>
                          <span>REF: 0{activeStep + 1}</span>
                        </div>
                      </div>
                    )}
                    
                    {/* Premium subtle dark gradient overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />
                    
                    {/* Active live tag inside the video container */}
                    <div className="absolute top-4 right-4 bg-black/85 backdrop-blur-md rounded-full px-4 py-1.5 border border-white/10 flex items-center gap-1.5 select-none shadow-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                      <span className="text-[9px] tracking-[0.2em] uppercase font-body font-medium text-white/90">
                        STREAM: STEP 0{activeStep + 1}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Badges at the video container bottom (strictly premium neutral border/badges style) */}
              <div className="mt-3 flex flex-wrap gap-1.5 items-center pl-1">
                <span className="text-[11px] uppercase tracking-wider font-body text-white/40 mr-1.5 select-none font-medium">
                  Included Functions:
                </span>
                <AnimatePresence mode="popLayout">
                  {cardsData[activeStep].includes.map((inc, j) => (
                    <motion.span
                      key={`${activeStep}-${j}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35, delay: j * 0.04, ease: 'easeOut' }}
                      className="text-[10px] sm:text-xs uppercase tracking-wider font-body font-medium text-white bg-white/10 px-3 py-1 rounded-md border border-white/5 shadow-sm transition-all select-none hover:bg-white/20 hover:border-white/10"
                    >
                      {inc}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>

            </div>

            {/* Right side (col-span-5): Clean stack of tabs that expand beautifully when active */}
            <div className="lg:col-span-5 flex flex-col justify-start gap-3">
              {cardsData.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <motion.button
                    key={idx}
                    variants={itemVariants}
                    id={`cap-selector-btn-${idx}`}
                    onClick={() => setActiveStep(idx)}
                    className={`text-left relative flex gap-4 p-4 xl:p-4 rounded-xl transition-all duration-300 w-full focus:outline-none cursor-pointer border group ${
                      isActive 
                        ? 'bg-white/[0.04] border-white/15 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.4)]' 
                        : 'bg-transparent border-transparent hover:bg-white/[0.015] hover:border-white/5'
                    }`}
                  >
                    {/* Animated vertical accent bar anchor - cleanly integrated neutral color */}
                    {isActive && (
                      <motion.div
                        layoutId="active-indicator-edge"
                        className="absolute left-0 top-3 bottom-3 w-1 bg-white/80 rounded-full"
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                      />
                    )}

                    {/* Simple grey/white structured numbering icon */}
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border select-none transition-all duration-300 ${
                      isActive
                        ? 'bg-white/15 border-white/25 text-white'
                        : 'bg-white/5 border-white/10 text-white/40'
                    }`}>
                      <span className="text-sm font-body font-medium">0{idx + 1}</span>
                    </div>

                    {/* Step description block with dynamic open/close details */}
                    <div className="flex flex-col justify-center gap-1.5 flex-1 pr-1">
                      <h3 className={`slide-heading-card transition-colors duration-300 font-medium ${
                        isActive ? 'text-white' : 'text-white/50'
                      }`}>
                        {step.title}
                      </h3>
                      
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                            animate={{ height: 'auto', opacity: 1, marginTop: 4 }}
                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
                            className="overflow-hidden"
                          >
                            <p className="slide-paragraph-body text-white/80 leading-relaxed">
                              {step.body}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      {!isActive && (
                        <div className="flex items-center gap-2 text-white/30 group-hover:text-white/60 mt-1 select-none transition-colors duration-300 text-xs font-semibold">
                          <span className="text-[10px] sm:text-xs">Explore Phase</span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

          </motion.div>

        </div>

      </div>
      </div>
    </div>
  );
}
