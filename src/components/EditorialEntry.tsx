import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface EditorialEntryProps {
  onEnter: (jumpTarget?: string) => void;
  onOpenResume: () => void;
}

export const TopSpider: React.FC = () => (
  <div className="dee-top-spider" aria-hidden="true">
    <svg viewBox="0 0 40 50" fill="none">
      {/* Body */}
      <ellipse cx="20" cy="22" rx="4.5" ry="6.5" fill="#142e58" stroke="#ffffff" strokeWidth="1.2" />
      <circle cx="20" cy="13.5" r="3" fill="#dc3545" stroke="#ffffff" strokeWidth="1" />
      {/* 8 Legs */}
      <path d="M16 17 L8 10 L4 15" stroke="#142e58" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M15.5 20 L6 18 L3 24" stroke="#142e58" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16 23 L7 28 L5 35" stroke="#142e58" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M17 26 L11 36 L10 43" stroke="#142e58" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 17 L32 10 L36 15" stroke="#142e58" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24.5 20 L34 18 L37 24" stroke="#142e58" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 23 L33 28 L35 35" stroke="#142e58" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M23 26 L29 36 L30 43" stroke="#142e58" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  </div>
);

export const EditorialEntry: React.FC<EditorialEntryProps> = ({
  onEnter,
  onOpenResume,
}) => {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [tubeStage1, setTubeStage1] = useState<'off' | 'dim' | 'lit'>('off');
  const [tubeStage2, setTubeStage2] = useState<'off' | 'dim' | 'lit'>('off');
  const [exiting, setExiting] = useState(false);
  const [clock, setClock] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        setClock(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          }).format(new Date()) + ' IST'
        );
      } catch {
        setClock('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Curtain opens after spider drop & rise
    const tCurtain = setTimeout(() => setCurtainOpen(true), 1450);

    // Neon tube flicker sequence for ABHINAV and JHA
    const t1 = setTimeout(() => setTubeStage1('dim'), 1550);
    const t2 = setTimeout(() => setTubeStage1('off'), 1640);
    const t3 = setTimeout(() => setTubeStage1('lit'), 1730);
    const t4 = setTimeout(() => setTubeStage2('dim'), 1820);
    const t5 = setTimeout(() => setTubeStage2('off'), 1900);
    const t6 = setTimeout(() => setTubeStage2('lit'), 1990);

    return () => {
      clearTimeout(tCurtain);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, []);

  const triggerExit = (jumpTarget?: string) => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      onEnter(jumpTarget);
    }, 380);
  };

  return (
    <div className={`dee-overlay ${exiting ? 'is-exiting' : ''}`} role="dialog" aria-label="Portfolio introduction">
      {/* Atmospheric background with sequenced portrait reveal */}
      <div className="dee-bg-stage">
        <motion.img
          src="/abhinav-portrait.jpg"
          alt="Abhinav Jha"
          className="dee-hero-bg-img"
          initial={{ opacity: 0, scale: 1.05, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.0, delay: 2.0, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="dee-hero-left-scrim" />
        <div className="dee-red-ambient" />
        <div className="dee-black-vignette" />
        <div className="dee-grain" />
      </div>

      {/* Top Navigation inside Editorial Entry */}
      <div className="dee-topbar">
        <div className="dee-topbar-meta">
          <span className="dee-status">OPEN TO AI &amp; FULL-STACK ROLES</span>
          <span className="dee-meta-divider" />
          <span className="dee-time-group">
            <span className="dee-location">Imphal, India</span>
            <span className="dee-dot-sep">·</span>
            <span className="dee-clock">{clock}</span>
          </span>
        </div>

        <nav className="dee-nav" aria-label="Quick entry navigation">
          <a
            href="#projects"
            className="dee-nav-link"
            onClick={(e) => {
              e.preventDefault();
              triggerExit('#projects');
            }}
          >
            Work
          </a>
          <a
            href="#about"
            className="dee-nav-link"
            onClick={(e) => {
              e.preventDefault();
              triggerExit('#about');
            }}
          >
            About
          </a>
          <a
            href="#contact"
            className="dee-nav-link dee-nav-cta"
            onClick={(e) => {
              e.preventDefault();
              triggerExit('#contact');
            }}
          >
            Let’s talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>

      {/* Main Editorial Typography & CTA */}
      <div className="dee-hero-content">
        <motion.p
          className="dee-kicker"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.5 }}
        >
          BUILD &nbsp;•&nbsp; CODE &nbsp;•&nbsp; INNOVATE
        </motion.p>

        <h1 className="dee-stacked-name dee-italic-name">
          <span className="dee-line-mask">
            <motion.span
              data-text="ABHINAV"
              className={`dee-name-line is-tube-${tubeStage1}`}
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.72, delay: 1.48, ease: [0.16, 1, 0.3, 1] }}
            >
              ABHINAV
            </motion.span>
          </span>
          <motion.span
            className="dee-laser-flare"
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 1.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left center' }}
          />
          <span className="dee-line-mask dee-line-mask-last">
            <motion.span
              data-text="JHA"
              className={`dee-name-line is-tube-${tubeStage2}`}
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.72, delay: 1.62, ease: [0.16, 1, 0.3, 1] }}
            >
              JHA
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="dee-enter-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.25 }}
        >
          <button
            type="button"
            className="dee-enter-btn"
            onClick={() => triggerExit()}
          >
            <span>Enter website</span>
            <ArrowRight size={15} className="dee-enter-arrow" />
          </button>

          <div className="dee-direct-jumps">
            <span className="dee-jump-divider" />
            <a
              href="#projects"
              className="dee-jump-link"
              onClick={(e) => {
                e.preventDefault();
                triggerExit('#projects');
              }}
            >
              Projects <ArrowUpRight size={13} />
            </a>
            <button
              type="button"
              className="dee-jump-link"
              style={{ background: 'transparent', border: 0, cursor: 'pointer' }}
              onClick={() => {
                triggerExit();
                setTimeout(onOpenResume, 420);
              }}
            >
              Resume
            </button>
          </div>
        </motion.div>
      </div>

      {/* SpiderOpening Split Curtain & Spider Drop Animation */}
      <AnimatePresence>
        {!curtainOpen && (
          <div className="dee-curtain-layer">
            <motion.div
              className="dee-curtain-half"
              initial={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="dee-curtain-seam dee-seam-red" />
            </motion.div>

            <motion.div
              className="dee-curtain-half"
              initial={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="dee-curtain-seam dee-seam-blue" />
            </motion.div>

            <motion.div
              className="dee-spider-drop-stage"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -180, scale: 0.22 }}
              transition={{ duration: 0.75, ease: [0.6, 0, 0.2, 1] }}
            >
              <div className="dee-thread-line" />
              <svg className="dee-boot-spider-svg" viewBox="0 0 120 140" fill="none">
                <ellipse cx="60" cy="64" rx="13" ry="19" fill="#0f172a" stroke="#f8fafc" strokeWidth="2" />
                <circle cx="60" cy="40" r="9" fill="#dc2626" stroke="#f8fafc" strokeWidth="1.8" />
                <path d="M48 48 L22 26 L12 42" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M46 57 L16 52 L8 72" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M47 67 L18 82 L14 104" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M51 77 L32 108 L28 128" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M72 48 L98 26 L108 42" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M74 57 L104 52 L112 72" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M73 67 L102 82 L106 104" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M69 77 L88 108 L92 128" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </motion.div>

            <motion.div
              className="dee-boot-center"
              initial={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="dee-boot-wording">INITIALIZING · ABHINAV JHA</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
