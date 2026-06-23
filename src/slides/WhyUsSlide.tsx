import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Activity, ListOrdered } from 'lucide-react';

export default function WhyUsSlide() {
  const sharepointUrl = "https://emagegroup-my.sharepoint.com/:v:/p/prathesha/IQCn9egYtcNoSr2EHbI89bJAAeC5tPrPMtTW-JwKklucjWs?e=eNbqE5&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbE1vZGUiOiJtaXMiLCJyZWZlcnJhbFZpZXciOiJwb3N0cm9sbC1jb3B5bGluayIsInJlZmVycmFsUGxheWJhY2tTZXNzaW9uSWQiOiI2MDhhZWUxOS04OGQwLTQ4YjItOGY0Yi02ZDY0NWZjMWYzZjIifX0%3D";
  const [videoSrc, setVideoSrc] = useState(`${sharepointUrl}&download=1`);

  const modelsData = [
    {
      title: "Anomaly Model",
      desc: "Find visual problems such as foreign objects, missing parts or defects. The model learns normal appearance and flags anything unusual.",
      examples: [
        "Foreign Objects",
        "Missing Items",
        "Visual Defects"
      ],
      imgSrc: "https://emagegroup-my.sharepoint.com/:i:/p/prathesha/IQDBP98aHhUmQ5CU7Xd0G_uhAZv-UGkht8fQsdhImnKvfRo?e=T82eeU&download=1",
      fallbackText: "Visual Anomaly Detection Core",
      icon: Eye
    },
    {
      title: "Motion Model",
      desc: "Track object movement and detect motion changes such as speed issues, wrong paths, timing errors, or unexpected behavior.",
      examples: [
        "Path Deviations",
        "Speed Anomalies",
        "Timing Errors"
      ],
      imgSrc: "https://emagegroup-my.sharepoint.com/:i:/p/prathesha/IQAqNgBII-DJS6jdFAG-kXvPASgU0nlWX0GkM6nRW4aIGLM?e=R4egMo&download=1",
      fallbackText: "Dynamic Motion Deviation Tracker",
      icon: Activity
    },
    {
      title: "Sequential Model",
      desc: "Analyze process steps over time and detect skipped steps, wrong order, or workflow violations in industrial operations.",
      examples: [
        "Skipped Steps",
        "Order Violations",
        "Wrong Sequences"
      ],
      imgSrc: "https://emagegroup-my.sharepoint.com/:i:/p/prathesha/IQDd-PCG00KITpjpX5GfpMSYAZ-YwEKv212AqzrE7ngA3D0?e=RrtDH3&download=1",
      fallbackText: "Logical Sequence & Operations Inspector",
      icon: ListOrdered
    }
  ];

  return (
    <div id="why-us-slide-container" className="relative w-full h-full overflow-hidden flex flex-col justify-between bg-black text-white">
      {/* Dynamic Keyframe Animations for our custom interactive CSS previews */}
      <style>{`
        @keyframes custom-scan {
          0%, 100% { top: 18%; }
          50% { top: 82%; }
        }
        @keyframes pulse-signal {
          0%, 100% { opacity: 0.5; transform: scale(0.97); }
          50% { opacity: 1; transform: scale(1.03); }
        }
        @keyframes sequence-flow {
          0% { transform: translateX(-10px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(65px); opacity: 0; }
        }
      `}</style>

      {/* Background MP4 Video with NO opacity reduction */}
      <video
        id="why-us-bg-video"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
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

      {/* Gradient Overlay: black-to-transparent from bottom to middle */}
      <div
        id="why-us-vignette"
        className="absolute bottom-0 left-0 right-0 h-[60%] z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(to top, black 20%, rgba(0,0,0,0.8) 50%, transparent)' }}
      />

      {/* Content Container */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-6 sm:pt-8 lg:pt-10 pb-20 sm:pb-24 lg:pb-24 overflow-y-auto scrollbar-none flex flex-col justify-start">
        
        <div className="my-auto w-full flex flex-col gap-6 md:gap-8 lg:gap-10">
          {/* Top Section */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6 shrink-0 text-left">
          <div className="flex flex-col max-w-2xl">
            <span className="slide-badge mb-2">
              Vision Models
            </span>
            <h2 className="slide-heading-hero shrink-0">
              Choose the Right Vision Model for Your Process.
            </h2>
          </div>
          
          <motion.p
            id="why-us-subtitle"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="slide-paragraph-body text-white/70 max-w-md pb-1 leading-relaxed"
          >
            MINT supports three focused model types, so users can train the system based on what they want to detect — visual anomalies, motion changes, or process sequence errors.
          </motion.p>
        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 w-full mt-0 lg:mb-0 shrink-0">
          {modelsData.map((card, i) => {
            const IconComponent = card.icon;
            
            return (
              <motion.div
                id={`model-card-${i}`}
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                className="liquid-glass rounded-2xl p-3 sm:p-3.5 flex flex-col justify-between group hover:bg-white/[0.02] transition-colors duration-300 border border-white/5 shadow-[0_10px_35px_-10px_rgba(0,0,0,0.5)]"
              >
                {/* Upper Area: Visual Animations & Description */}
                <div className="mb-3 text-left flex flex-col gap-3">
                  {/* Visual container at top of card configured as premium compact widescreen aspect */}
                  <div className="relative w-full aspect-[1.45/1] rounded-xl overflow-hidden bg-neutral-950 border border-white/10 flex items-center justify-center">
                    
                    {/* Consistent high-tech grid overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#374151_1px,transparent_1px),linear-gradient(to_bottom,#374151_1px,transparent_1px)] bg-[size:10px_10px] opacity-[0.2]" />

                    {/* Highly-crafted Symmetrical HUD Header Indicator for ALL boxes */}
                    <div className="absolute top-2.5 left-3 right-3 flex justify-between items-center text-[7px] font-mono text-white/40 tracking-wider uppercase z-20 pointer-events-none">
                      <span>{i === 0 ? "SCAN_FEED_01" : i === 1 ? "VECTOR_FLOW" : "WORKFLOW_03"}</span>
                      <span>{i === 0 ? "FPS: 30.0" : i === 1 ? "RATE: 20Hz" : "CYCLE: ACTIVE"}</span>
                    </div>

                    {/* Highly-crafted Symmetrical HUD Footer Indicator for ALL boxes */}
                    <div className="absolute bottom-2.5 left-3 right-3 flex justify-between items-center text-[7px] font-mono tracking-wider uppercase z-20 pointer-events-none">
                      <span className="text-white/30">{i === 0 ? "METHOD: ANOMALY" : i === 1 ? "METHOD: TRAJECTORY" : "METHOD: SEQUENTIAL"}</span>
                      <span className="text-white/60 font-semibold animate-pulse">{i === 0 ? "● FAULT_DETECTED" : i === 1 ? "● OUT_OF_BOUNDS" : "● ERROR_HALT"}</span>
                    </div>

                    {/* Redesigned Animation 1: Precision High-Tech Holographic Scan */}
                    {i === 0 && (
                      <div className="absolute inset-0 flex flex-col justify-between p-3 overflow-hidden select-none pointer-events-none">
                        {/* Target Frame Corner Braces - Compact & Elegant */}
                        <div className="absolute top-4.5 left-4.5 w-3 h-3 border-t border-l border-white/50" />
                        <div className="absolute top-4.5 right-4.5 w-3 h-3 border-t border-r border-white/50" />
                        <div className="absolute bottom-4.5 left-4.5 w-3 h-3 border-b border-l border-white/50" />
                        <div className="absolute bottom-4.5 right-4.5 w-3 h-3 border-b border-r border-white/50" />

                        {/* Interactive Inspection Grid Content */}
                        <div className="relative w-full h-full flex items-center justify-center">
                          {/* Concentric Polar Circles */}
                          <div className="absolute w-[60%] aspect-square rounded-full border border-white/10" />
                          <div className="absolute w-[40%] aspect-square rounded-full border border-dashed border-white/20 animate-[spin_25s_linear_infinite]" />
                          <div className="absolute w-[20%] aspect-square rounded-full border border-white/5" />

                          {/* Sweeping Laser Line with absolute keyframe bounds */}
                          <div className="absolute left-4 right-4 h-[1.5px] bg-gradient-to-r from-transparent via-white/80 to-transparent shadow-[0_0_6px_rgba(255,255,255,0.7)] z-10" style={{ animation: 'custom-scan 3.5s ease-in-out infinite' }} />

                          {/* Large, Beautiful Bounding Box & Target Callout */}
                          <div className="absolute top-[20%] right-[22%] flex flex-col gap-1 items-start z-20">
                            {/* Fault identification target bounding box */}
                            <div className="w-9 h-9 border border-white bg-white/[0.04] relative flex items-center justify-center" style={{ animation: 'pulse-signal 1.8s infinite' }}>
                              {/* Inner target crosshair lines */}
                              <div className="absolute inset-x-0 h-[0.5px] bg-white/40" />
                              <div className="absolute inset-y-0 w-[0.5px] bg-white/40" />
                              <div className="w-2.5 h-2.5 rounded-full border border-white bg-white animate-ping opacity-75" />
                              <div className="w-1.5 h-1.5 rounded-full bg-white relative z-10" />
                            </div>
                            
                            {/* Callout Info Tag */}
                            <div className="border border-white/60 bg-neutral-950/95 py-0.5 px-1 rounded flex flex-col leading-none" style={{ animation: 'pulse-signal 1.8s infinite' }}>
                              <span className="text-[5.5px] font-bold text-white font-mono tracking-widest uppercase">ANOM_FAULT</span>
                              <span className="text-[4px] text-white/50 font-mono mt-0.5 uppercase">CONFIDENCE: 99.4%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Redesigned Animation 2: High-Fidelity Oscilloscope Trajectory */}
                    {i === 1 && (
                      <div className="absolute inset-0 flex flex-col justify-between p-3 overflow-hidden select-none pointer-events-none w-full h-full">
                        {/* Interactive Cartesian Grid Vectors */}
                        <div className="absolute top-0 bottom-0 left-8 w-[1px] bg-white/10" />
                        <div className="absolute left-0 right-0 bottom-8 h-[1px] bg-white/10" />

                        {/* Graphic Area */}
                        <div className="relative w-full h-full flex items-center justify-center">
                          {/* Widescreen-mapped SVG curve */}
                          <svg className="absolute inset-0 w-full h-full stroke-white/20 fill-none" viewBox="0 0 160 110">
                            {/* Grid Axes Markers */}
                            <line x1="15" y1="55" x2="145" y2="55" strokeDasharray="1 3" strokeWidth="0.5" className="stroke-white/15" />
                            <line x1="80" y1="10" x2="80" y2="100" strokeDasharray="1 3" strokeWidth="0.5" className="stroke-white/15" />

                            {/* Reference corridor safety boundaries */}
                            <path d="M 15 55 Q 50 20, 80 55 T 145 55" strokeWidth="0.8" strokeDasharray="2 3" className="stroke-white/10" />
                            <path d="M 15 55 Q 50 90, 80 55 T 145 55" strokeWidth="0.8" strokeDasharray="2 3" className="stroke-white/10" />

                            {/* Corridor centerline vector - expected trend path */}
                            <path d="M 15 55 Q 80 20, 145 55" strokeWidth="1" strokeDasharray="3 3" className="stroke-white/20" />

                            {/* Bold, premium actual deviated trail stream */}
                            <path id="trajectory-curve-widescreen" d="M 15 55 Q 80 95, 145 55" strokeWidth="1.8" className="stroke-white/70" />

                            {/* Rapid movement glow particle along curve */}
                            <circle r="3.5" className="fill-white drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]">
                              <animateMotion dur="2.5s" repeatCount="indefinite" path="M 15 55 Q 80 95, 145 55" />
                            </circle>
                          </svg>

                          {/* Dynamic Deviation Callout alert on the deviated curve */}
                          <div className="absolute bottom-[16%] left-[24%] border border-white bg-neutral-950/95 py-0.5 px-1.5 rounded flex flex-col leading-none z-10 animate-[pulse-signal_1.8s_infinite]">
                            <span className="text-[5.5px] font-bold text-white font-mono tracking-widest uppercase mb-0.5">⚠ PATH_OUT</span>
                            <span className="text-[4px] text-white/50 font-mono uppercase">DEV_Y: +28.4mm</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Redesigned Animation 3: Fully Symmetrical workflow logical order process validation */}
                    {i === 2 && (
                      <div className="absolute inset-0 flex flex-col justify-center items-center p-3 gap-2.5 overflow-hidden select-none pointer-events-none">
                        
                        {/* Beautiful, Prominent Logical Verification Header Alert box */}
                        <div className="mx-auto w-[90%] border border-white bg-neutral-950/95 py-1 px-2.5 rounded text-center z-10 flex flex-col justify-center items-center" style={{ animation: 'pulse-signal 1.5s infinite' }}>
                          <span className="text-[8px] font-mono font-bold text-white tracking-widest block leading-none">ORDER VIOLATION</span>
                          <span className="text-[4.5px] font-mono text-white/50 block tracking-wider uppercase mt-0.5">WORKFLOW_VIOLATION // SEQ_ERR</span>
                        </div>

                        {/* Centered Symmetrical Interactive Node Sequence */}
                        <div className="flex items-center justify-center gap-2 relative z-10 w-full shrink-0 px-2 py-0.5">
                          {/* Node 1 */}
                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full bg-white/10 border border-white/40 flex items-center justify-center text-[9px] font-mono font-bold text-white">✓</div>
                            <span className="text-[5px] font-mono text-white/40 mt-1 uppercase tracking-wide">STEP 01</span>
                          </div>

                          {/* Connector Line 1 with moving pulse */}
                          <div className="w-6 h-[1px] bg-white/20 relative overflow-hidden">
                            <div className="absolute left-0 top-0 bottom-0 bg-white w-1.5" style={{ animation: 'sequence-flow 1.5s infinite linear' }} />
                          </div>

                          {/* Node 2 - Failed check alarm node */}
                          <div className="flex flex-col items-center select-none">
                            <div className="w-7 h-7 rounded-full bg-neutral-950 border border-white flex items-center justify-center text-[9px] font-mono font-bold text-white animate-pulse">✗</div>
                            <span className="text-[5px] font-mono text-white/90 font-bold mt-1 uppercase tracking-wide">MISSED</span>
                          </div>

                          {/* Connector Line 2 */}
                          <div className="w-6 h-[1px] bg-white/10" />

                          {/* Node 3 - Future pending step */}
                          <div className="flex flex-col items-center">
                            <div className="w-7 h-7 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-[8px] font-mono font-light text-white/25">03</div>
                            <span className="text-[5px] font-mono text-white/25 mt-1 uppercase tracking-wide">STEP 03</span>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>

                  {/* Body Paragraph - styled explicitly matching standard text paragraphs of other slides */}
                  <p className="slide-paragraph-body text-white/80 min-h-[48px]">
                    {card.desc}
                  </p>
                </div>

                {/* Bottom Section: Avatar-style Icon Badge + Metadata stacked */}
                <div className="flex items-center gap-3 pt-3 border-t border-white/10 w-full mt-auto">
                  {/* Styled Avatar Circle for Icon */}
                  <div className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-white/15 group-hover:border-white/20 flex items-center justify-center shrink-0 border border-white/5 select-none font-body text-sm font-semibold text-white/95 transition-all duration-300">
                    <IconComponent className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex flex-col text-left min-w-0 flex-1">
                    <span className="slide-heading-card text-white leading-none mb-1 truncate">
                      {card.title}
                    </span>
                    <span className="text-white/50 group-hover:text-white/70 font-body font-normal text-[11.5px] sm:text-xs leading-tight whitespace-normal text-wrap transition-colors duration-300">
                      {card.examples.join(' • ')}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
      </div>
    </div>
  );
}

