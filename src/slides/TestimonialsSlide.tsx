import { motion } from 'motion/react';
import HlsVideo from '../components/HlsVideo';

export default function TestimonialsSlide() {
  const tableData = [
    {
      feature: "Monitoring",
      traditional: "Invasive/Manual sampling",
      mint: "Continuous Non-Invasive Streaming"
    },
    {
      feature: "Line Clearance",
      traditional: "Subjective Human Check",
      mint: "Automated, Trace based Verification"
    },
    {
      feature: "Risk Management",
      traditional: "Detected Post-Event",
      mint: "Real-time Early Anomaly Detection"
    },
    {
      feature: "Compliance",
      traditional: "Manual Paper Logs",
      mint: "100% Video Digital Thread"
    }
  ];

  return (
    <div id="stats-slide-container" className="relative w-full h-full overflow-hidden flex flex-col justify-between bg-black text-white">
      {/* Background Grayscale Video */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <HlsVideo
          src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
          className="w-full h-full object-cover"
          style={{ filter: 'saturate(0)' }}
        />
      </div>

      {/* Content Container (no overlay as specified) */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-6 sm:pt-8 lg:pt-10 pb-20 sm:pb-24 lg:pb-24 overflow-y-auto scrollbar-none flex flex-col justify-start">
        
        <div className="my-auto w-full flex flex-col gap-6 md:gap-8 lg:gap-10">
          {/* Top Header Section */}
        <div className="flex flex-col gap-2">
          <span className="slide-badge">
            Impact & ROI
          </span>
          <h2 className="slide-heading-hero max-w-4xl shrink-0 font-heading text-white">
            The Intelligence Advantage
          </h2>
          <p className="slide-paragraph-body text-white/60 max-w-2xl mt-1 leading-relaxed">
            Real-time visual feeds and early anomaly detection replace subjective checks and manual sampling with 100% video-based traceability.
          </p>
        </div>

        {/* Stats Grid / Table & ROI Conclusion */}
        <div className="flex flex-col gap-6 lg:gap-8 w-full mb-2 text-left">
          {/* Table Container */}
          <div className="liquid-glass rounded-2xl overflow-hidden border border-white/10 w-full">
            <div className="overflow-x-auto w-full scrollbar-none">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/15 bg-white/[0.04]">
                    <th className="p-4 sm:p-5 text-[11px] sm:text-xs font-mono font-semibold text-white/50 tracking-wider uppercase">FEATURE</th>
                    <th className="p-4 sm:p-5 text-[11px] sm:text-xs font-mono font-semibold text-white/50 tracking-wider uppercase">TRADITIONAL METHODS</th>
                    <th className="p-4 sm:p-5 text-[11px] sm:text-xs font-mono font-semibold text-white/95 tracking-wider uppercase bg-white/[0.02]">MINT-ENABLED OPERATIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {tableData.map((row, i) => (
                    <motion.tr 
                      key={i} 
                      className="hover:bg-white/[0.01] transition-colors"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    >
                      <td className="p-4 sm:p-5 font-mono font-bold text-white/95 slide-text-body-size">{row.feature}</td>
                      <td className="p-4 sm:p-5 text-white/50 font-normal slide-text-body-size">{row.traditional}</td>
                      <td className="p-4 sm:p-5 text-white font-medium bg-white/[0.01] slide-text-body-size">
                        <div className="flex items-center gap-2">
                           <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse shrink-0" />
                           {row.mint}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
      </div>
    </div>
  );
}
