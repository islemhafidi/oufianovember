import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Vote, Sun, Moon, Home, User, BookOpen, Newspaper, Globe, Play, Heart } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext.jsx';


// ─────────────────────────────────────────────────────────
// useActiveSection — watches which section is in viewport
// ─────────────────────────────────────────────────────────
function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0]);

  useEffect(() => {
    const observers = [];
    const map = new Map();

    sectionIds.forEach((id) => {
      const el = document.getElementById(id.replace('#', ''));
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          map.set(id, entry.intersectionRatio);
          let best = sectionIds[0];
          let bestRatio = -1;
          map.forEach((ratio, key) => {
            if (ratio > bestRatio) { bestRatio = ratio; best = key; }
          });
          setActive(best);
        },
        { threshold: [0, 0.2, 0.5, 0.8], rootMargin: '-10% 0px -10% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sectionIds.join(',')]);

  return active;
}

// ─────────────────────────────────────────────────────────
// SidebarBubble — desktop right-sidebar nav item
// ─────────────────────────────────────────────────────────
function SidebarBubble({ href, icon: Icon, label, isActive, isVote = false, onClick, isDark, isRtl }) {
  const [hovered, setHovered] = useState(false);

  const handleClick = (e) => {
    if (onClick) { e.preventDefault(); onClick(e); }
  };

  const bubble = (
    <motion.div
      layout
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{
        width: hovered ? 'auto' : '48px',
        backgroundColor: isVote
          ? '#D21034'
          : isActive
          ? '#006233'
          : isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
        boxShadow: isVote
          ? '0 4px 20px rgba(210,16,52,0.45)'
          : isActive
          ? '0 4px 20px rgba(0,98,51,0.35)'
          : '0 2px 8px rgba(0,0,0,0.08)',
      }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="flex items-center gap-2.5 h-12 rounded-full px-3 cursor-pointer overflow-hidden select-none"
      style={{ minWidth: '48px' }}
    >
      <motion.div
        animate={{ scale: isActive || isVote ? 1.1 : 1 }}
        transition={{ duration: 0.2 }}
        className="flex items-center justify-center shrink-0 w-6 h-6"
      >
        <Icon
          className="h-5 w-5"
          style={{
            color: isVote || isActive ? '#ffffff' : isDark ? '#94a3b8' : '#64748b',
          }}
        />
      </motion.div>

      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
            className="text-sm font-bold font-tajawal whitespace-nowrap overflow-hidden"
            style={{ color: isVote || isActive ? '#ffffff' : isDark ? '#e2e8f0' : '#1e293b' }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );

  if (onClick) {
    return (
      <button onClick={handleClick} className="flex justify-end w-full">
        {bubble}
      </button>
    );
  }

  return (
    <a href={href} onClick={handleClick} className="flex justify-end w-full">
      {bubble}
    </a>
  );
}

// ─────────────────────────────────────────────────────────
// MobileBubble — bottom nav item for mobile
// ─────────────────────────────────────────────────────────
function MobileBubble({ href, icon: Icon, label, onClick, isVote = false, isDark }) {
  const [active, setActive] = useState(false);

  const handleClick = (e) => {
    setActive(true);
    setTimeout(() => setActive(false), 600);
    if (onClick) onClick(e);
  };

  if (isVote) {
    return (
      <motion.button onClick={handleClick} whileTap={{ scale: 0.88 }} className="flex flex-col items-center gap-1">
        <motion.div
          animate={{ scale: active ? [1, 1.22, 1] : 1 }}
          transition={{ duration: 0.4 }}
          className="w-14 h-14 rounded-full flex items-center justify-center -mt-5 border-4"
          style={{
            background: 'linear-gradient(135deg, #D21034, #9b0e25)',
            boxShadow: '0 6px 24px rgba(210,16,52,0.55)',
            borderColor: isDark ? '#03170D' : '#ffffff',
          }}
        >
          <Icon className="h-6 w-6 text-white" />
        </motion.div>
        <span className="text-[10px] font-bold font-tajawal" style={{ color: '#D21034' }}>{label}</span>
      </motion.button>
    );
  }

  return (
    <motion.a href={href} onClick={handleClick} whileTap={{ scale: 0.88 }} className="flex flex-col items-center gap-1">
      <motion.div
        animate={{ scale: active ? [1, 1.22, 1] : 1, backgroundColor: active ? '#006233' : 'transparent' }}
        transition={{ duration: 0.35 }}
        className="w-10 h-10 rounded-2xl flex items-center justify-center"
      >
        <Icon className="h-5 w-5" style={{ color: active ? '#ffffff' : isDark ? '#64748b' : '#94a3b8' }} />
      </motion.div>
      <span className="text-[10px] font-semibold font-tajawal" style={{ color: active ? '#006233' : isDark ? '#64748b' : '#94a3b8' }}>
        {label}
      </span>
    </motion.a>
  );
}

// ─────────────────────────────────────────────────────────
// Main Navbar Component
// ─────────────────────────────────────────────────────────
export default function Navbar({ lang, setLang, text, setShowVoting, setShowVolunteer, settings }) {
  const [scrolled, setScrolled] = useState(false);
  const isRtl = lang === 'ar';
  const { isDark, toggleDarkMode } = useTheme();

  // Scroll Progress logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });


  const candidateName = lang === 'ar'
    ? (settings?.candidate_name || 'عماد رزايقية')
    : (settings?.candidate_name_en || 'Imed Rezaikia');
  const listNumber = settings?.list_number ?? 102;
  const candidateNumber = settings?.candidate_number ?? 2;

  const sectionIds = ['#hero', '#campaign-video', '#about', '#program', '#news'];
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleVote = () => setShowVoting(true);

  const navItems = [
    { href: '#hero',           icon: Home,      ar: 'الرئيسية', en: 'Home'    },
    { href: '#campaign-video', icon: Play,      ar: 'الفيديو التعريفي', en: 'Intro Video' },
    { href: '#about',          icon: User,      ar: 'من أنا',   en: 'About'   },
    { href: '#program',        icon: BookOpen,  ar: 'البرنامج', en: 'Program' },
    { href: '#news',           icon: Newspaper, ar: 'الأخبار',  en: 'News'    },
  ];

  // ── Countdown to July 2, 2026
  const TARGET = new Date('2026-07-02T00:00:00');
  const calcTime = () => {
    const diff = TARGET - new Date();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
    return {
      days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      done: false,
    };
  };
  const [countdown, setCountdown] = useState(calcTime);
  useEffect(() => {
    if (countdown.done) return;
    const id = setInterval(() => setCountdown(calcTime()), 1000);
    return () => clearInterval(id);
  }, [countdown.done]);

  return (
    <>
      {/* ══════════════════ TOP BAR — Brand + utility controls ══════════════════ */}
      <motion.header
        dir="ltr"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-40 flex items-stretch"
        style={{
          height: scrolled ? '68px' : '80px',
          transition: 'height 0.3s ease',
          backgroundColor: isDark ? 'rgba(3,23,13,0.97)' : 'rgba(255,255,255,0.97)',
          borderBottom: isDark ? '1px solid rgba(212,175,55,0.14)' : '1px solid rgba(226,232,240,0.9)',
          boxShadow: scrolled
            ? (isDark ? '0 4px 24px rgba(0,0,0,0.45)' : '0 4px 24px rgba(0,0,0,0.06)')
            : 'none',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="w-full max-w-screen-xl mx-auto flex items-center justify-between px-4 sm:px-8">

          {/* LEFT: Utility toggles */}
          <div className="flex items-center gap-2">
            {/* Volunteer button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setShowVolunteer && setShowVolunteer(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-2xl border text-xs font-black transition-all duration-200 font-tajawal"
              style={{
                color: '#D21034',
                borderColor: 'rgba(210,16,52,0.25)',
                backgroundColor: isDark ? 'rgba(210,16,52,0.08)' : 'rgba(210,16,52,0.05)',
              }}
            >
              <Heart className="h-3.5 w-3.5" />
              <span>{isRtl ? 'تطوع معنا' : 'Volunteer'}</span>
            </motion.button>

            {/* Dark mode */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={toggleDarkMode}
              className="p-2.5 rounded-2xl border transition-all duration-200"
              style={{
                color: isDark ? '#D4AF37' : '#006233',
                borderColor: isDark ? 'rgba(212,175,55,0.25)' : 'rgba(0,98,51,0.18)',
                backgroundColor: isDark ? 'rgba(212,175,55,0.06)' : 'rgba(0,98,51,0.04)',
              }}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </motion.button>

            {/* Language */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-2xl border text-xs font-black transition-all duration-200"
              style={{
                color: isDark ? '#D4AF37' : '#006233',
                borderColor: isDark ? 'rgba(212,175,55,0.25)' : 'rgba(0,98,51,0.18)',
                backgroundColor: isDark ? 'rgba(212,175,55,0.06)' : 'rgba(0,98,51,0.04)',
              }}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
            </motion.button>
          </div>

          {/* CENTER: Red skewed brand block — always visible */}
          <div className="h-full flex items-stretch">
            <div
              className="bg-gradient-to-r from-algerian-red to-[#b80d2a] px-10 sm:px-14 flex items-center justify-center shadow-md select-none transform -skew-x-12 border-x-4 border-white h-full"
              style={{ boxShadow: '0 4px 18px rgba(210,16,52,0.2)' }}
            >
              <div className="transform skew-x-12 flex flex-col items-center text-center">
                <span className="text-white font-tajawal font-black tracking-tight leading-none text-base sm:text-xl">
                  {candidateName}
                </span>
                <span className="text-[8px] sm:text-[9px] font-bold text-yellow-300 uppercase tracking-widest leading-none mt-1 font-sans">
                  {isRtl
                    ? `قائمة ${listNumber} | رقم ${candidateNumber}`
                    : `List ${listNumber} | No. ${candidateNumber}`}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Compact Countdown widget (visible on all screens) */}
          <div className="flex flex-col items-center gap-0.5 select-none shrink-0">
            <span
              className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest font-tajawal"
              style={{ color: isDark ? '#D4AF37' : '#006233' }}
            >
              {isRtl ? 'موعد الانتخابات' : 'Election Day'}
            </span>
            {countdown.done ? (
              <span className="text-[10px] sm:text-xs font-black" style={{ color: '#D21034' }}>
                {isRtl ? 'اليوم!' : 'Today!'}
              </span>
            ) : (
              <div className="flex items-center gap-0.5 sm:gap-1" dir="ltr">
                {[
                  { v: countdown.days,    l: isRtl ? 'ي' : 'd' },
                  { v: countdown.hours,   l: isRtl ? 'س' : 'h' },
                  { v: countdown.minutes, l: isRtl ? 'د' : 'm' },
                  { v: countdown.seconds, l: isRtl ? 'ث' : 's' },
                ].map((item, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span className="text-[10px] sm:text-xs font-black opacity-30" style={{ color: isDark ? '#e2e8f0' : '#334155' }}>:</span>}
                    <div className="flex flex-col items-center">
                      <motion.span
                        key={item.v}
                        initial={{ y: -5, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        className="text-xs sm:text-sm font-black tabular-nums leading-none font-tajawal"
                        style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                      >
                        {String(item.v).padStart(2, '0')}
                      </motion.span>
                      <span className="text-[7px] sm:text-[8px] font-bold font-tajawal" style={{ color: isDark ? '#64748b' : '#94a3b8' }}>{item.l}</span>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* Elegant Scroll Progress Indicator Line */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-[3px]"
            style={{
              scaleX,
              transformOrigin: isRtl ? '100% 50%' : '0% 50%',
              background: 'linear-gradient(90deg, #006233 0%, #D4AF37 50%, #D21034 100%)',
            }}
          />
        </div>
      </motion.header>

      {/* ══════════════════ DESKTOP RIGHT SIDEBAR BUBBLE NAV ══════════════════ */}
      <div className="hidden md:flex fixed right-4 top-0 bottom-0 items-center justify-center z-40 pointer-events-none">
        <motion.aside
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="pointer-events-auto flex flex-col items-end"
        >
          {/* Glass pill container */}
          <div
            className="flex flex-col items-end gap-2 p-2.5 rounded-3xl"
            style={{
              backgroundColor: isDark ? 'rgba(3,23,13,0.92)' : 'rgba(255,255,255,0.92)',
              border: isDark ? '1px solid rgba(212,175,55,0.18)' : '1px solid rgba(200,210,220,0.8)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              boxShadow: isDark
                ? '0 8px 40px rgba(0,0,0,0.55)'
                : '0 8px 40px rgba(0,0,0,0.12)',
            }}
          >
            {/* Nav section items */}
            {navItems.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.35, ease: 'easeOut' }}
              >
                <SidebarBubble
                  href={item.href}
                  icon={item.icon}
                  label={isRtl ? item.ar : item.en}
                  isActive={activeSection === item.href}
                  isDark={isDark}
                  isRtl={isRtl}
                />
              </motion.div>
            ))}

            {/* Divider */}
            <div
              className="w-full h-px"
              style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}
            />

            {/* Vote bubble — prominent red */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.35, ease: 'easeOut' }}
            >
              <SidebarBubble
                icon={Vote}
                label={isRtl ? 'صوّت الآن' : 'Vote Now'}
                isVote
                onClick={handleVote}
                isDark={isDark}
                isRtl={isRtl}
              />
            </motion.div>
          </div>
        </motion.aside>
      </div>

      {/* ══════════════════ MOBILE BOTTOM BUBBLE NAV ══════════════════ */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.45, ease: 'easeOut' }}
        className="md:hidden fixed bottom-4 left-3 right-3 z-40"
      >
        <div
          className="flex items-center justify-around px-2 py-2 rounded-[28px] border"
          style={{
            backgroundColor: isDark ? 'rgba(3,23,13,0.96)' : 'rgba(255,255,255,0.97)',
            borderColor: isDark ? 'rgba(212,175,55,0.18)' : 'rgba(226,232,240,0.9)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            boxShadow: isDark
              ? '0 -2px 0 rgba(212,175,55,0.06), 0 12px 40px rgba(0,0,0,0.55)'
              : '0 -1px 0 rgba(0,0,0,0.04), 0 12px 40px rgba(0,0,0,0.1)',
          }}
        >
          <MobileBubble href="#hero"           icon={Home}      label={isRtl ? 'الرئيسية' : 'Home'}    isDark={isDark} />
          <MobileBubble href="#campaign-video" icon={Play}      label={isRtl ? 'الفيديو'  : 'Video'}   isDark={isDark} />
          <MobileBubble href="#about"          icon={User}      label={isRtl ? 'من أنا'   : 'About'}   isDark={isDark} />
          <MobileBubble                        icon={Vote}      label={isRtl ? 'صوّت'     : 'Vote'}    isVote onClick={handleVote} isDark={isDark} />
          <MobileBubble href="#program"        icon={BookOpen}  label={isRtl ? 'البرنامج' : 'Program'} isDark={isDark} />
          <MobileBubble href="#news"           icon={Newspaper} label={isRtl ? 'الأخبار'  : 'News'}    isDark={isDark} />
        </div>
      </motion.div>
    </>
  );
}
