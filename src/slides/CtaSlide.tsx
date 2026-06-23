import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Mail, Calendar, Sparkles, Check } from 'lucide-react';

export default function CtaSlide() {
  const [isBooked, setIsBooked] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <div id="cta-slide-container" className="relative w-full h-full overflow-hidden flex flex-col justify-between bg-black text-white">
      {/* Background MP4 Video with transparent overlays to match the 5th slide theme */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none bg-neutral-950">
        <video
          id="cta-bg-video"
          className="w-full h-full object-cover opacity-65"
          autoPlay
          loop
          muted
          playsInline
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_024928_1efd0b0d-6c02-45a8-8847-1030900c4f63.mp4"
        />
        {/* Subtle black/grey transparent overlay to match the theme like in slide 5 */}
        <div className="absolute inset-0 bg-black/30 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/50 z-[2]" />
      </div>

      {/* Content Container (padded bottom so footer sits cleanly above SlideControls) */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-6 sm:pt-8 lg:pt-10 pb-20 sm:pb-24 lg:pb-24 flex flex-col justify-between overflow-y-auto scrollbar-none gap-6 md:gap-8">
        
        <div className="my-auto w-full flex flex-col gap-6 md:gap-8">
          {/* Top Header Label */}
        <div className="flex flex-col">
          <span className="slide-badge mb-3">
            Next Steps
          </span>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-16 xl:gap-20 my-auto w-full">
          
          {/* Left Column */}
          <div className="flex-1 max-w-2xl text-left">
            <motion.h2
              id="cta-headline"
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="slide-heading-hero mb-5 whitespace-pre-line"
            >
              Secure your private{"\n"}consultation.
            </motion.h2>

            <motion.p
              id="cta-body"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
              className="slide-paragraph-body max-w-md mb-8 md:mb-10"
            >
              Confidentiality & Inquiries: For an in-depth understanding of the product capabilities, you may schedule a private consultation with our authorised representatives.
            </motion.p>

            {/* Interactive State Alert and Buttons */}
            <motion.div
              id="cta-buttons-container"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: 'easeOut' }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center gap-4">
                <button
                  id="cta-book-call-btn"
                  onClick={() => setIsBooked(true)}
                  className="bg-white text-black hover:bg-neutral-200 transition-colors duration-300 rounded-full px-6 py-3 text-sm font-body font-semibold flex items-center justify-center gap-1.5 transform active:scale-95 cursor-pointer shadow-xl"
                >
                  <Calendar className="w-4 h-4 text-black" />
                  Schedule Call
                  <ArrowUpRight className="w-4 h-4 text-black" />
                </button>

                <button
                  id="cta-view-pricing-btn"
                  onClick={() => setSelectedPlan(selectedPlan ? null : 'MINT Pillars')}
                  className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-body font-medium text-white hover:bg-white/10 transition-colors duration-300 transform active:scale-95 cursor-pointer"
                >
                  Core Pillars
                </button>
              </div>

              {/* Dynamic Book Dialog */}
              <AnimatePresence>
                {isBooked && (
                  <motion.div
                    id="cta-confirmed-modal"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="liquid-glass-strong rounded-xl p-4 max-w-sm mt-2 border border-white/10"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-body font-semibold text-white flex items-center gap-1.5">
                          Request received! <Sparkles className="w-3 h-3 text-yellow-300" />
                        </h4>
                        <p className="text-xs text-white/70 font-body font-normal mt-1">
                          Our representatives will contact you shortly to coordinate your private briefing.
                        </p>
                        <button
                          id="cta-dismiss-modal-btn"
                          onClick={() => setIsBooked(false)}
                          className="text-[10px] uppercase tracking-wider text-white/40 hover:text-white mt-2 inline-block font-bold transition-all underline cursor-pointer"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedPlan && (
                  <motion.div
                    id="cta-pricing-modal"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="liquid-glass rounded-xl p-4 max-w-sm mt-2 border border-white/10"
                  >
                    <div className="flex flex-col gap-2.5">
                      <h4 className="text-xs uppercase tracking-widest text-white/30 font-semibold mb-1">MINT Capabilities</h4>
                      
                      <div className="flex flex-col gap-0.5 text-left">
                        <span className="font-heading text-xs text-white font-medium">1. Behavioural Modelling</span>
                        <p className="text-[11px] sm:text-xs text-white/70 font-body font-normal leading-normal">MINT learns the process "Visual Signature" — mechanical rhythms, kinematics, and flow.</p>
                      </div>

                      <div className="flex flex-col gap-0.5 text-left">
                        <span className="font-heading text-xs text-white font-medium">2. Pre-Defect Detection</span>
                        <p className="text-[11px] sm:text-xs text-white/70 font-body font-normal leading-normal">Fuses multimodal deep learning with maths to detect micro-deviations before physical damage.</p>
                      </div>

                      <div className="flex flex-col gap-0.5 text-left">
                        <span className="font-heading text-xs text-white font-medium">3. Continuous Digital Thread</span>
                        <p className="text-[11px] sm:text-xs text-white/70 font-body font-normal leading-normal">100% video audit trail transforming quality checks into searchable compliance records.</p>
                      </div>

                      <button
                        id="cta-close-pricing-btn"
                        onClick={() => setSelectedPlan(null)}
                        className="text-[10px] uppercase tracking-widest text-white/50 hover:text-white mt-1.5 inline-block font-bold transition-all text-left cursor-pointer"
                      >
                        [ Close ]
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Column */}
          <motion.div
            id="cta-right-box"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
            className="liquid-glass rounded-2xl p-6 sm:p-8 w-full max-w-sm lg:max-w-[360px] xl:max-w-[390px] shrink-0 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="liquid-glass-strong rounded-full w-11 h-11 flex items-center justify-center shrink-0 hover:scale-105 transition-transform duration-300 animate-pulse">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm uppercase tracking-[0.25em] text-white/70 font-body font-semibold">
                Inquiries
              </span>
            </div>

            {/* Contacts Info */}
            <div className="flex flex-col gap-2 text-left">
              <div>
                <span className="text-[11px] text-white/40 uppercase tracking-widest font-body font-medium block mb-1">Email</span>
                <a
                  id="cta-mail-link"
                  href="mailto:info@emagegroup.com"
                  className="text-lg font-body font-medium text-white hover:text-white/80 transition-colors duration-200 block"
                >
                  info@emagegroup.com
                </a>
              </div>
              <div>
                <span className="text-[11px] text-white/40 uppercase tracking-widest font-body font-medium block mb-1">Phone</span>
                <a
                  id="cta-phone-link"
                  href="tel:+6568460226"
                  className="text-lg font-body font-medium text-white hover:text-white/80 transition-colors duration-200 block"
                >
                  +65 6846 0226
                </a>
              </div>
              <div>
                <span className="text-[11px] text-white/40 uppercase tracking-widest font-body font-medium block mb-1">Website</span>
                <a
                  id="cta-web-link"
                  href="https://www.emagegroup.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-base font-body font-medium text-white hover:text-white/80 transition-colors duration-200 block"
                >
                  www.emagegroup.com
                </a>
              </div>
            </div>

            {/* Locations Divider & Info */}
            <div className="mt-6 pt-5 border-t border-white/10 text-left">
              <span className="text-[11px] text-white/40 uppercase tracking-widest font-body font-medium block mb-2.5">Singapore HQ</span>
              <div className="text-white/75 font-body text-sm flex flex-col gap-1.5">
                <span className="font-semibold text-white">Emage Group</span>
                <span>7 Gambas Cres, #09-02</span>
                <span>Ark@Gambas</span>
                <span>Singapore 757087</span>
              </div>
            </div>
          </motion.div>

        </div>
        </div>

        {/* Footer (sit perfectly structured on bottom slide above controls) */}
        <motion.div
          id="cta-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
          className="flex flex-col md:flex-row justify-between items-center gap-3 border-t border-white/10 pt-4 w-full mt-4 pb-2"
        >
          <span className="text-white/50 text-xs sm:text-sm font-body font-normal">
            © 2026 Emage Group. ignite. innovate. inspire.
          </span>
          <div className="flex items-center gap-4 text-white/50 text-xs sm:text-sm font-body font-normal">
            <a id="footer-privacy-link" href="#" className="hover:text-white/80 transition-colors duration-200">Privacy</a>
            <a id="footer-terms-link" href="#" className="hover:text-white/80 transition-colors duration-200">Terms</a>
            <a id="footer-contact-link" href="#" className="hover:text-white/80 transition-colors duration-200">Contact</a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
