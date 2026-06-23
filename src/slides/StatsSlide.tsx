import { motion } from 'motion/react';
import HlsVideo from '../components/HlsVideo';

export default function StatsSlide() {
  const stats = [
    {
      num: "99.95%",
      label: "System Uptime",
      desc: "Reliable monitoring for continuous production environments."
    },
    {
      num: "<18ms",
      label: "Inference Latency",
      desc: "Fast visual analysis for real-time anomaly detection and response."
    },
    {
      num: "10K+",
      label: "FPS Processing",
      desc: "High-throughput video processing for multiple cameras and production lines."
    },
    {
      num: "PB Scale",
      label: "Data Handling",
      desc: "Built to manage large volumes of video, frames, models, and audit records."
    }
  ];

  return (
    <div id="stats-slide-container" className="relative w-full h-full overflow-hidden flex flex-col justify-between bg-black text-white">
      {/* Background Grayscale Video */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none bg-neutral-950">
        <HlsVideo
          src="https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8"
          className="w-full h-full object-cover opacity-60"
          style={{ filter: 'saturate(0) brightness(0.65) contrast(1.1)' }}
        />
        {/* Subtle black/grey transparent overlay to match the theme */}
        <div className="absolute inset-0 bg-black/25 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/45 z-[2]" />
      </div>

      {/* Content Container (no overlay as specified) */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-6 sm:pt-8 lg:pt-10 pb-20 sm:pb-24 lg:pb-24 overflow-y-auto scrollbar-none flex flex-col justify-start">
        
        <div className="my-auto w-full flex flex-col gap-6 md:gap-8 lg:gap-10">
          {/* Top Header Section */}
        <div className="flex flex-col gap-2">
          <span className="slide-badge">
            Performance Specs
          </span>
          <h2 className="slide-heading-hero max-w-4xl shrink-0">
            Built for Industrial Scale
          </h2>
          <p className="slide-paragraph-body text-white/60 max-w-2xl mt-1 leading-relaxed">
            MINT is designed for high-speed visual intelligence, real-time inference, and large-scale process monitoring across demanding industrial environments.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 w-full mb-2 text-left">
          {stats.map((item, i) => (
            <motion.div
              id={`stats-item-${i}`}
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
              className="flex flex-col gap-3"
            >
              <div className="h-px bg-white/15 w-full" />
              <div className="flex items-start gap-4 sm:gap-6 lg:gap-8">
                <span className="text-2xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.65rem] font-heading font-semibold text-white leading-none shrink-0 select-none min-w-[90px] sm:min-w-[125px]">
                  {item.num}
                </span>
                <div className="flex flex-col gap-1 pr-2">
                  <span className="text-white font-heading font-bold text-sm sm:text-base tracking-wide uppercase">
                    {item.label}
                  </span>
                  <p className="text-white/70 slide-paragraph-body leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
      </div>
    </div>
  );
}
