import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import BlurText from '../components/BlurText';

interface TitleSlideProps {
  onNext: () => void;
}

export default function TitleSlide({ onNext }: TitleSlideProps) {
  const [videoSrc, setVideoSrc] = useState("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_084718_72a17915-4964-4059-afcd-22d59399b72e.mp4");

  const techStack = [
    { name: 'React', desc: 'Frontend Framework' },
    { name: 'TypeScript', desc: 'Type Safety' },
    { name: 'Python', desc: 'Backend Logic' },
    { name: 'PostgreSQL', desc: 'Database' },
    { name: 'TensorFlow', desc: 'AI/ML/DL' },
    { name: 'OpenCV', desc: 'Computer Vision' },
    { name: 'Neuron-D', desc: 'Hardware AI' },
    { name: 'Docker', desc: 'Containers' },
  ];

  return (
    <div id="title-slide-container" className="relative w-full h-full overflow-hidden flex flex-col justify-between bg-black text-white">
      {/* Background MP4 Video with transparent overlays to match the closing slide */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none bg-neutral-950">
        <video
          id="title-bg-video"
          className="w-full h-full object-cover opacity-65"
          autoPlay
          loop
          muted
          playsInline
          src={videoSrc}
          onError={() => {
            // If SharePoint requires auth/CORS blocking, fall back to high-quality fallback video
            setVideoSrc("https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260411_104032_69319010-2458-492b-b04d-b40a5dfa4482.mp4");
          }}
        />
        <div className="absolute inset-0 bg-black/30 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/50 z-[2]" />
      </div>

      {/* Content Overlay Container */}
      <div className="relative z-10 w-full h-full overflow-y-auto scrollbar-none flex flex-col justify-between px-6 md:px-12 lg:px-20 pt-3 sm:pt-4 lg:pt-5 pb-20 sm:pb-24 lg:pb-24 gap-6">

        {/* Top bar with Logo */}
        <motion.div
          id="title-top-bar"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="flex items-center justify-between w-full"
        >
          <div className="flex items-center">
            <div className="flex items-center gap-2 shrink-0">
              {/* Freestanding 3D Glass M (No border/outer BG) */}
              <svg className="w-6 h-6 sm:w-7 sm:h-7 select-none drop-shadow-[0_4px_10px_rgba(255,255,255,0.15)] shrink-0" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  {/* Linear glass transparency gradient for body */}
                  <linearGradient id="glassMLetterGrad" x1="0" y1="0" x2="100" y2="100">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                    <stop offset="35%" stopColor="#ffffff" stopOpacity="0.45" />
                    <stop offset="70%" stopColor="#e2f1f5" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
                  </linearGradient>
                  {/* Glassy edge stroke gradient to emulate refraction */}
                  <linearGradient id="glassMStrokeGrad" x1="0" y1="0" x2="100" y2="100">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="25%" stopColor="#a3e635" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
                    <stop offset="75%" stopColor="#38bdf8" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
                  </linearGradient>
                  {/* Glow filter */}
                  <filter id="mReflectionGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                
                {/* Base Glass M Shape */}
                <path 
                  d="M 15 82 L 15 18 L 36 18 L 50 48 L 64 18 L 85 18 L 85 82 L 71 82 L 71 39 L 53 74 L 47 74 L 29 39 L 29 82 Z" 
                  fill="url(#glassMLetterGrad)"
                  stroke="url(#glassMStrokeGrad)"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                
                {/* Premium internal reflections / prismatic glares */}
                <path 
                  d="M 15 18 L 36 18 L 50 48" 
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path 
                  d="M 64 18 L 85 18 L 85 45" 
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.6"
                />
                <path 
                  d="M 29 82 L 29 55" 
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.4"
                />
                
                {/* Tiny glossy light dots on process corners */}
                <circle cx="50" cy="48" r="2.5" fill="#ffffff" opacity="0.9" filter="url(#mReflectionGlow)" />
              </svg>
              
              {/* Cohesive textual brand block */}
              <div className="flex flex-col items-start justify-center">
                <span className="font-heading text-white text-base sm:text-lg font-bold tracking-wider leading-none">MINT</span>
                <span className="text-white/70 text-[11px] sm:text-xs leading-relaxed font-body font-normal">
                  Ignite. Innovate. Inspire.
                </span>
              </div>
            </div>
            <div className="hidden sm:block w-px h-6 bg-white/20 mx-3 self-center" />
            <span className="hidden sm:block text-[10px] lg:text-[11px] text-white/60 tracking-[0.24em] uppercase font-body font-semibold self-center">
              Emage Group
            </span>
          </div>
 
          {/* Header Action Buttons */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <motion.button
              id="header-sign-in-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-white/80 hover:text-white font-body text-sm sm:text-base font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              Sign In
            </motion.button>
            <button
              id="header-get-started-btn"
              onClick={onNext}
              className="btn-primary whitespace-nowrap shrink-0"
            >
              Get Started
              <ArrowUpRight className="w-4 h-4 text-white shrink-0" />
            </button>
          </div>
        </motion.div>

        {/* Center content */}
        <div className="flex-1 flex flex-col justify-center items-center text-center max-w-4xl mx-auto mt-4 sm:mt-8">
          
          {/* Pill Badge */}
          <motion.div
            id="title-pill-badge"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="liquid-glass rounded-full p-2 pr-6 inline-flex items-center gap-4 max-w-fit mb-5 sm:mb-7"
          >
            <span className="bg-white text-black rounded-full px-4 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-widest leading-none">
              MINT
            </span>
            <span className="text-white/95 text-sm sm:text-base font-medium font-body tracking-wide pr-1">
              The Industrial "Master Brain"
            </span>
          </motion.div>

          {/* Heading with BlurText */}
          <h1 className="slide-heading-hero mb-4 sm:mb-6">
            <BlurText text="Multimodal Intelligence & Networked Tracking" delay={60} />
          </h1>

          {/* Subtitle */}
          <motion.p
            id="title-subtitle"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
            className="slide-paragraph-body max-w-2xl mb-6 sm:mb-8 md:mb-10"
          >
            Modern automation is fast yet traditional inspection is reactive — MINT eliminates this "intelligence gap" by shifting from static, post-event Pass/Fail checks to proactive error prevention.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            id="title-cta-container"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: 'easeOut' }}
          >
            <button
              id="title-get-started-btn"
              onClick={onNext}
              className="btn-primary"
            >
              Get Started
              <ArrowUpRight className="w-4 h-4 text-white" />
            </button>
          </motion.div>

        </div>

        {/* Bottom Technology Stack Bar containing Infinite Marquee Train */}
        <motion.div
          id="title-tech-stack"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4, ease: 'easeOut' }}
          className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-10 pt-4 sm:pt-6 border-t border-white/5 w-full"
        >
          <div className="flex flex-col gap-1 shrink-0 text-left leading-normal font-body max-w-sm md:max-w-sm">
            <p className="text-white text-xs sm:text-sm font-semibold tracking-wide uppercase font-heading">
              Technology Stack
            </p>
            <p className="text-white/70 text-[11px] sm:text-xs leading-relaxed font-body font-normal">
              Built with cutting-edge technologies for industrial-grade performance and reliability
            </p>
          </div>
          <div className="overflow-hidden flex-1 w-full mask-gradient">
            <div className="flex w-max animate-marquee py-1">
              {[...techStack, ...techStack, ...techStack, ...techStack].map((item, i) => (
                <div key={i} className="flex items-center gap-2 mx-5 shrink-0">
                  <div className="liquid-glass w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-semibold text-white border border-white/10 shrink-0 select-none">
                    {item.name[0]}
                  </div>
                  <div className="flex flex-col justify-center leading-tight">
                    <span className="text-xs sm:text-sm font-semibold text-white/95 tracking-wide font-body shrink-0 select-none">
                      {item.name}
                    </span>
                    <span className="text-[9px] sm:text-[10px] text-white/60 tracking-wider font-body shrink-0 select-none font-normal">
                      {item.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
