import { motion } from 'motion/react';
import { Factory, FlaskConical, Dna, Cpu } from 'lucide-react';
import HlsVideo from '../components/HlsVideo';

export default function ProblemSlide() {
  const cardsData = [
    {
      industry: "High-Speed Manufacturing",
      title: "Process Drift Monitoring",
      desc: "Detect process deviations, sealing changes, and mechanical drift before they cause major failures.",
      icon: Factory
    },
    {
      industry: "Pharma & Food",
      title: "Smart Line Clearance",
      desc: "Verify production lines are clean, clear, and ready for the next run with automated sweeps.",
      icon: FlaskConical
    },
    {
      industry: "Life Sciences",
      title: "Live Bioprocess Monitoring",
      desc: "Track cell growth and early batch deviations in real time without contacting sensitive environments.",
      icon: Dna
    },
    {
      industry: "Aerospace & Electronics",
      title: "Precision Assembly Verification",
      desc: "Confirm correct workflow execution and verify all assembly steps are completed in sequence.",
      icon: Cpu
    }
  ];

  return (
    <div id="problem-slide-container" className="relative w-full h-full overflow-hidden flex items-center bg-black text-white">
      {/* Background HlsVideo */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <HlsVideo
          src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
          className="w-full h-full object-cover"
        />
      </div>

      {/* 60% black overlay */}
      <div id="problem-vignette-overlay" className="absolute inset-0 bg-black/60 z-[1] pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-6 sm:pt-8 lg:pt-10 pb-20 sm:pb-24 lg:pb-24 overflow-y-auto scrollbar-none flex flex-col justify-start">
        
        <div className="my-auto w-full flex flex-col gap-6 md:gap-8 lg:gap-10">
          {/* Top Header Section */}
          <div className="flex flex-col gap-2 text-left">
            <motion.span
              id="problem-badge"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="slide-badge"
            >
              Where MINT Helps
            </motion.span>
            
            <motion.h2
              id="problem-heading"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="slide-heading-hero max-w-4xl tracking-tight"
            >
              Industrial Vision Intelligence
            </motion.h2>
            
            <motion.p
              id="problem-body"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="slide-paragraph-body text-white/60 max-w-2xl mt-1 leading-relaxed"
            >
              Deploy adaptive vision models that learn on the edge to automate checks, verify complex structures, and track minute physical deviations in real time.
            </motion.p>
          </div>

          {/* 4-Column Cards Grid - Swiss Editorial Style without heavy rectangle box */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full mb-2 text-left">
            {cardsData.map((card, i) => {
              const IconComponent = card.icon;
              return (
                <motion.div
                  id={`problem-card-${i}`}
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                  className="group border-t border-white/15 pt-5 flex flex-col justify-between h-full gap-4 hover:border-white/40 transition-all duration-300"
                >
                  {/* Header with Icon and Industry label */}
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] sm:text-xs font-mono font-medium tracking-wider text-white/50 uppercase bg-white/5 px-2 py-0.5 rounded">
                        {card.industry}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 text-white/80 shrink-0 group-hover:bg-white/10 group-hover:border-white/35 transition-all duration-300">
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="slide-heading-card text-white/95 leading-tight mt-1 group-hover:text-white transition-colors duration-300">
                      {card.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="slide-paragraph-body text-white/60 leading-relaxed mt-auto">
                    {card.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
