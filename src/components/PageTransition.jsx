import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

// ─── 1. Sophisticated Cinematic Bezier Curve ──────────────────────────────────
export const CINE_EASE = [0.76, 0, 0.24, 1];

// ─── 2. Transition Variants ───────────────────────────────────────────────────

// A. Standard Sleek Mask Fade
export const fadeMaskVariants = {
  initial: {
    opacity: 0,
    filter: 'blur(8px)',
  },
  animate: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: CINE_EASE,
    },
  },
  exit: {
    opacity: 0,
    filter: 'blur(8px)',
    transition: {
      duration: 0.6,
      ease: CINE_EASE,
    },
  },
};

// B. Curtain Reveal (for Hero to Program / Grid Pages)
export const curtainOverlayVariants = {
  initial: {
    y: '0%',
  },
  animate: {
    y: '-100%',
    transition: {
      duration: 0.95,
      ease: CINE_EASE,
      delay: 0.1,
    },
  },
};

// C. Hero to About Route - Slide & Fade Content
export const aboutContentVariants = {
  initial: {
    opacity: 0,
    y: 30,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: CINE_EASE,
      delay: 0.2, // Let the morph finish or lead the way
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.5,
      ease: CINE_EASE,
    },
  },
};

// D. Staggered Grid Container & Card Elements
export const gridContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.4,
    },
  },
};

export const gridCardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.96,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: CINE_EASE,
    },
  },
};

// ─── 3. Reusable Page Transition Component Wrapper ───────────────────────────
export function PageTransition({ children, transitionType }) {
  return (
    <motion.div
      variants={fadeMaskVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full min-h-screen flex flex-col"
    >
      {children}
    </motion.div>
  );
}

// ─── 4. Red Header Banner Curtain Reveal Overlay ──────────────────────────────
export function CampaignCurtainReveal() {
  return (
    <motion.div
      className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-gradient-to-r from-algerian-red via-[#b80d2a] to-algerian-red"
      variants={curtainOverlayVariants}
      initial="initial"
      animate="animate"
      style={{
        boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
      }}
    >
      {/* Decorative center emblem or campaign slogan */}
      <div className="flex flex-col items-center text-center text-white select-none">
        <span className="text-sm font-bold uppercase tracking-widest text-yellow-300 opacity-90 mb-2">
          القائمة الحرة أوفياء نوفمبر
        </span>
        <h2 className="text-3xl md:text-4xl font-tajawal font-black tracking-wide">
          الجزائر منتصرة
        </h2>
      </div>
    </motion.div>
  );
}
