import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext.jsx';

const TARGET_DATE = new Date('2026-07-02T00:00:00');

function getTimeLeft() {
  const diff = TARGET_DATE - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

function Digit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <motion.span
        key={value}
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="text-sm sm:text-base font-black font-tajawal tabular-nums leading-none"
        style={{ color: '#ffffff', minWidth: '1.6ch', textAlign: 'center' }}
      >
        {String(value).padStart(2, '0')}
      </motion.span>
      <span className="text-[9px] font-semibold uppercase tracking-widest mt-0.5" style={{ color: 'rgba(255,255,255,0.6)' }}>
        {label}
      </span>
    </div>
  );
}

function Sep() {
  return (
    <span className="text-sm font-black mb-3 select-none" style={{ color: 'rgba(255,255,255,0.4)' }}>:</span>
  );
}

export default function CountdownBanner({ lang }) {
  const [time, setTime] = useState(getTimeLeft);
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (time.done) return;
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, [time.done]);

  const labels = isRtl
    ? { days: 'يوم', hours: 'ساعة', minutes: 'دقيقة', seconds: 'ثانية' }
    : { days: 'Days', hours: 'Hrs',  minutes: 'Min',   seconds: 'Sec'   };

  const msg = isRtl
    ? 'الموعد الانتخابي — 2 جويلية 2026'
    : 'Election Day — July 2, 2026';

  const doneMsg = isRtl ? '🎉 يوم الانتخابات قد حلّ!' : '🎉 Election Day is here!';

  return (
    <motion.div
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-3 sm:gap-5 px-4 py-1.5"
      style={{
        background: 'linear-gradient(90deg, #006233 0%, #004d28 40%, #9b0e25 80%, #D21034 100%)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.25)',
      }}
      dir="ltr"
    >
      {/* Label */}
      <div className="hidden sm:flex items-center gap-1.5 shrink-0">
        <Timer className="h-3.5 w-3.5" style={{ color: '#D4AF37' }} />
        <span className="text-[11px] font-bold text-white font-tajawal whitespace-nowrap">
          {msg}
        </span>
      </div>

      {/* Separator dot */}
      <span className="hidden sm:block w-1 h-1 rounded-full bg-white/30" />

      {/* Countdown digits */}
      {time.done ? (
        <span className="text-sm font-black text-white font-tajawal">{doneMsg}</span>
      ) : (
        <div className="flex items-end gap-2">
          <Digit value={time.days}    label={labels.days}    />
          <Sep />
          <Digit value={time.hours}   label={labels.hours}   />
          <Sep />
          <Digit value={time.minutes} label={labels.minutes} />
          <Sep />
          <Digit value={time.seconds} label={labels.seconds} />
        </div>
      )}

      {/* Mobile label (short) */}
      <span className="sm:hidden text-[10px] font-bold text-white/70 font-tajawal whitespace-nowrap">
        {isRtl ? '٢ جويلية' : 'Jul 2'}
      </span>
    </motion.div>
  );
}
