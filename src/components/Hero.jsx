import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Vote, FileText, Landmark } from 'lucide-react';
import { getTotalVotes } from '../utils/supabaseService';
import { useTheme } from '../contexts/ThemeContext';
import VotingProgress from './VotingProgress';
import DynamicSEO from './DynamicSEO';

export default function Hero({ lang, text, setShowVoting, refreshTrigger, settings }) {
  const isRtl = lang === 'ar';
  const { isDark } = useTheme();
  const { scrollY } = useScroll();
  const goldLineScaleY = useTransform(scrollY, [0, 600], [1, 2.2]);
  const goldLineOpacity = useTransform(scrollY, [0, 600], [1, 0.3]);
  const [voteCount, setVoteCount] = useState(0);
  const [loadingVotes, setLoadingVotes] = useState(true);

  const listNumber = settings?.list_number ?? 102;
  const candidateNumber = settings?.candidate_number ?? 2;

  useEffect(() => {
    fetchVoteCount();
  }, [refreshTrigger]);

  const fetchVoteCount = async () => {
    try {
      const result = await getTotalVotes();
      if (result.success) {
        setVoteCount(result.count);
      }
    } catch (error) {
      console.error('Failed to fetch vote count:', error);
    } finally {
      setLoadingVotes(false);
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-32 pb-12 flex items-center justify-center bg-zellige overflow-hidden"
      style={{ backgroundColor: isDark ? '#02130b' : '#fafafa' }}
    >
      {/* Dynamic Profile SEO Head injection */}
      <DynamicSEO 
        title={isRtl ? 'الصفحة التعريفية والموقع الرسمي' : 'Official Presentation Page'}
        description={isRtl ? 'تعرّف على مسيرة وأهداف الأستاذ المترشح عماد رزايقية' : 'Explore the journey and goals of candidate Imed Rezaikia'}
        schemaType="ProfilePage"
        urlPath="/"
        candidateSettings={settings}
      />
      {/* Decorative Gradient Background Blobs */}
      <motion.div 
        key={isDark ? 'dark-blob1' : 'light-blob1'}
        className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full blur-3xl -z-20 pointer-events-none" 
        style={{ backgroundColor: isDark ? 'rgba(0,98,51,0.1)' : 'rgba(0,98,51,0.05)' }} 
      />
      <motion.div 
        key={isDark ? 'dark-blob2' : 'light-blob2'}
        className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full blur-3xl -z-20 pointer-events-none" 
        style={{ backgroundColor: isDark ? 'rgba(210,16,52,0.1)' : 'rgba(210,16,52,0.05)' }} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ═══════════════════════════════════════
               HERO TEXT COLUMN — Premium Redesign
          ═══════════════════════════════════════ */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
            }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-start gap-0"
          >


            {/* ── Candidate Name & Party Premium Lockup ── */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut', staggerChildren: 0.2 } } }}
              className="relative mb-6 flex flex-col items-center lg:items-start"
            >
              {/* Party Eyebrow Badge */}
              <motion.div 
                variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}
                className="mb-4 inline-flex flex-row items-center justify-center px-6 py-2 rounded-full border shadow-sm backdrop-blur-md"
                style={{ 
                  borderColor: 'rgba(212,175,55,0.3)', 
                  background: isDark 
                    ? 'linear-gradient(90deg, rgba(3,23,13,0.9), rgba(7,42,25,0.95))' 
                    : 'linear-gradient(90deg, rgba(255,255,255,0.8), rgba(250,250,250,0.95))',
                  boxShadow: isDark 
                    ? '0 4px 20px rgba(212,175,55,0.15)' 
                    : '0 4px 20px rgba(212,175,55,0.12)'
                }}
              >
                <div className="flex items-center gap-1.5">
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D21034' }} />
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D4AF37' }} />
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#006233' }} />
                </div>
                <span 
                  className="font-tajawal font-bold mx-4"
                  style={{ 
                    fontSize: 'clamp(0.9rem, 1.5vw, 1.15rem)',
                    color: isDark ? '#D4AF37' : '#006233', 
                  }}
                >
                  {lang === 'ar' ? 'القائمة الحرة أوفياء نوفمبر' : 'Oufia November Independent List'}
                </span>
                <div className="flex items-center gap-1.5">
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#006233' }} />
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D4AF37' }} />
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D21034' }} />
                </div>
              </motion.div>

              {/* Main Candidate Name */}
              <motion.div 
                variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }} 
                className={`relative w-full text-center ${isRtl ? 'lg:text-right' : 'lg:text-left'} isolate`}
              >
                 {/* Gold Accent Bar for Name */}
                  <motion.div
                    key={isDark ? 'dark-line' : 'light-line'}
                    className={`absolute ${isRtl ? '-right-6' : '-left-6'} top-3 bottom-3 w-1.5 rounded-full hidden lg:block shadow-sm`}
                    style={{ 
                      background: 'linear-gradient(180deg, #D4AF37 0%, rgba(212,175,55,0.1) 100%)',
                      scaleY: goldLineScaleY,
                      opacity: goldLineOpacity,
                      originY: 0
                    }}
                  />
                 <h1
                   key={isDark ? 'dark-title' : 'light-title'}
                   className="font-tajawal font-black leading-tight relative z-20 transition-colors duration-300"
                   style={{
                     fontSize: 'clamp(3.5rem, 7vw, 5.5rem)',
                     textShadow: isDark 
                       ? '0px 10px 30px rgba(212,175,55,0.2)' 
                       : '0px 10px 30px rgba(0,98,51,0.12)',
                     letterSpacing: '-0.02em',
                   }}
                 >
                   <span style={{
                     background: isDark 
                       ? 'linear-gradient(135deg, #e6d38b 0%, #D4AF37 100%)' 
                       : 'linear-gradient(135deg, #00522b 0%, #008f4c 100%)',
                     WebkitBackgroundClip: 'text',
                     WebkitTextFillColor: 'transparent',
                     backgroundClip: 'text',
                     display: 'inline',
                     paddingBottom: '0.1em',
                     transition: 'all 0.3s ease'
                   }}>
                     {text.hero.candidateName}
                   </span>
                 </h1>
              </motion.div>
            </motion.div>

            {/* ── Slogan / subtitle heading ── */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } }}
              className="mb-5"
            >
              <h2
                className="font-tajawal font-bold leading-snug"
                style={{
                  fontSize: 'clamp(1.25rem, 2.8vw, 2rem)',
                  color: isDark ? '#e2e8f0' : '#1e293b',
                  letterSpacing: '-0.005em',
                }}
              >
                {text.hero.title}
              </h2>
            </motion.div>

            {/* ── Decorative divider ── */}
            <motion.div
              variants={{ hidden: { scaleX: 0, opacity: 0 }, visible: { scaleX: 1, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } } }}
              className="h-px w-24 mb-6 rounded-full"
              style={{
                originX: isRtl ? 1 : 0,
                background: 'linear-gradient(90deg, #D4AF37, rgba(212,175,55,0.1))',
              }}
            />

            {/* ── Body text ── */}
            <motion.p
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } }}
              className="font-tajawal text-lg leading-relaxed mb-9 max-w-lg"
              style={{ color: isDark ? '#94a3b8' : '#475569', fontWeight: 400, lineHeight: 1.9 }}
            >
              {text.hero.subtitle}
            </motion.p>

            {/* ── Compact Glass Voting Progress Widget ── */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut', delay: 0.3 } } }}
              className="w-full max-w-lg mb-6"
            >
              {!loadingVotes && (
                <VotingProgress 
                  currentVotes={voteCount} 
                  targetVotes={settings?.vote_goal ?? 2500} 
                />
              )}
            </motion.div>

            {/* ── CTA Buttons ── */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto"
            >
              {/* Primary CTA — Vote */}
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(0,98,51,0.35)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowVoting(true)}
                className="relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-2xl font-tajawal font-bold text-lg text-white overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #006233 0%, #004d28 100%)',
                  boxShadow: '0 4px 20px rgba(0,98,51,0.3)',
                }}
              >
                {/* Shimmer sweep */}
                <motion.span
                  className="absolute inset-0 opacity-0"
                  style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)' }}
                  animate={{ opacity: [0, 1, 0], x: ['-100%', '100%'] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.5 }}
                />
                <Vote className="h-5 w-5 relative z-10" />
                <span className="relative z-10">{text.hero.ctaPrimary}</span>
              </motion.button>

              {/* Secondary CTA — Program */}
              <motion.a
                href="#program"
                whileHover={{ scale: 1.03, borderColor: '#D4AF37', color: isDark ? '#D4AF37' : '#006233' }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-tajawal font-bold text-lg transition-colors"
                style={{
                  background: isDark ? 'rgba(3,23,13,0.85)' : 'rgba(255,255,255,0.85)',
                  border: '2px solid rgba(212,175,55,0.4)',
                  color: isDark ? '#e2e8f0' : '#374151',
                  backdropFilter: 'blur(6px)',
                }}
              >
                <FileText className="h-5 w-5" style={{ color: '#D4AF37' }} />
                <span>{text.hero.ctaSecondary}</span>
              </motion.a>
            </motion.div>

            {/* ── Mobile-only list/candidate badges ── */}
            <motion.div
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.4, delay: 0.15 } } }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:hidden"
            >
              <span className="inline-flex items-center gap-1.5 bg-algerian-green text-white text-xs font-bold font-tajawal px-4 py-2 rounded-xl shadow">
                {text.hero.listBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-algerian-red text-white text-xs font-bold font-tajawal px-4 py-2 rounded-xl shadow">
                {text.hero.candidateBadge}
              </span>
            </motion.div>

          </motion.div>

          {/* Portrait / Campaign Poster Column */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? -60 : 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center items-center relative py-8"
          >
            {/* ── Outer glow halo ── */}
            <div
              className="absolute inset-4 rounded-3xl blur-2xl opacity-30 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, #006233, #D4AF37)' }}
            />

            {/* ── Decorative rotating dashed ring ── */}
            <div
              className="absolute inset-[-8px] rounded-[2.5rem] border-2 border-dashed border-algerian-gold/40 pointer-events-none"
              style={{ animation: 'spin 30s linear infinite' }}
            />

            {/* ── Main poster frame ── */}
            <motion.div 
              className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
              style={{
                border: '4px solid',
                borderColor: '#D4AF37',
                boxShadow: '0 0 0 1px rgba(0,98,51,0.3), 0 32px 64px rgba(0,0,0,0.25), 0 0 40px rgba(212,175,55,0.2)',
                maxWidth: '420px',
                width: '100%',
              }}
            >
              {/* Flag-colored top stripe */}
              <div className="h-1.5 flex">
                <div className="bg-algerian-green flex-1" />
                <div className="bg-white w-8" />
                <div className="bg-algerian-red flex-1" />
              </div>

              <motion.img
                src={settings?.hero_portrait_url || '/candidate_portrait.webp'}
                alt={text.hero.candidateName}
                className="w-full h-auto object-cover block select-none"
                draggable={false}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                width={420}
                height={520}
                style={{ aspectRatio: '420/520' }}
              />

              {/* Flag-colored bottom stripe */}
              <div className="h-1.5 flex">
                <div className="bg-algerian-red flex-1" />
                <div className="bg-white w-8" />
                <div className="bg-algerian-green flex-1" />
              </div>
            </motion.div>

            {/* ── Corner accent: top-right ── */}
            <div className="absolute top-6 right-4 w-10 h-10 border-t-4 border-r-4 border-algerian-green rounded-tr-2xl pointer-events-none z-20" />
            {/* ── Corner accent: bottom-left ── */}
            <div className="absolute bottom-6 left-4 w-10 h-10 border-b-4 border-l-4 border-algerian-red rounded-bl-2xl pointer-events-none z-20" />

            {/* ── FLOATING BADGE: Candidate #2 ── */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-2 -right-4 lg:-right-6 bg-gradient-to-br from-algerian-red to-algerian-red/80 text-white rounded-2xl p-3.5 shadow-xl border border-white/20 z-30"
            >
              <div className="flex items-center gap-2">
                <div className="bg-white/20 p-1.5 rounded-lg">
                  <Award className="h-5 w-5 text-algerian-gold" />
                </div>
                <div>
                  <span className="text-[10px] block opacity-90 leading-none">المرشح</span>
                  <span className="text-lg font-black leading-none text-algerian-gold">N° {candidateNumber}</span>
                </div>
              </div>
            </motion.div>

            {/* ── FLOATING BADGE: List #102 ── */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-2 -left-4 lg:-left-6 bg-gradient-to-br from-algerian-green to-algerian-dark text-white rounded-2xl p-3.5 shadow-xl border border-white/25 z-30 font-arabic"
            >
              <div className="flex items-center gap-2">
                <div className="bg-white/10 p-1.5 rounded-lg">
                  <Landmark className="h-5 w-5 text-algerian-gold" />
                </div>
                <div>
                  <span className="text-[10px] block opacity-90 leading-none">القائمة</span>
                  <span className="text-lg font-black leading-none text-algerian-gold">{listNumber}</span>
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
