import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Vote, FileText, Calendar, Award, Compass, ArrowLeft, ArrowRight } from 'lucide-react';

// Import our custom transition components and variants
import {
  PageTransition,
  CampaignCurtainReveal,
  aboutContentVariants,
  gridContainerVariants,
  gridCardVariants,
  CINE_EASE
} from './PageTransition';

// ─────────────────────────────────────────────────────────────────────────────
// 1. Routed Hero Component (Source of the Morph)
// ─────────────────────────────────────────────────────────────────────────────
export function RoutedHero({ text, settings }) {
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-12 flex items-center justify-center bg-zellige overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left text column */}
            <div className="lg:col-span-7 flex flex-col items-start gap-4">
              <h1 className="text-5xl lg:text-7xl font-tajawal font-black text-algerian-green">
                {settings?.candidate_name || 'الأستاذ عماد رزايقية'}
              </h1>
              <p className="text-xl text-slate-600 font-tajawal">
                {text?.hero?.title || 'أصالة - عصرنة وتشبيب، الجزائر منتصرة'}
              </p>
              
              <div className="flex gap-4 mt-6">
                <Link
                  to="/about"
                  className="px-8 py-4 bg-algerian-green hover:bg-algerian-green-hover text-white font-bold rounded-2xl transition-all shadow-lg flex items-center gap-2"
                >
                  <span>من أنا (About)</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/program"
                  className="px-8 py-4 border-2 border-algerian-gold text-slate-800 font-bold rounded-2xl bg-white/80 hover:bg-white transition-all shadow flex items-center gap-2"
                >
                  <span>البرنامج الانتخابي</span>
                  <FileText className="h-5 w-5 text-algerian-gold" />
                </Link>
              </div>
            </div>

            {/* Right portrait column (Source of Shared Layout Morph) */}
            <div className="lg:col-span-5 flex justify-center relative">
              <motion.div
                layoutId="candidate-portrait-frame"
                transition={{ duration: 0.85, ease: CINE_EASE }}
                className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-algerian-gold"
                style={{ maxWidth: '380px', width: '100%' }}
              >
                <motion.img
                  layoutId="candidate-portrait-image"
                  transition={{ duration: 0.85, ease: CINE_EASE }}
                  src={settings?.hero_portrait_url || '/candidate_portrait.png'}
                  alt="Mr. Emad Rezaikia"
                  className="w-full h-auto object-cover block"
                />
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </PageTransition>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Routed About Component (Target of the Morph)
// ─────────────────────────────────────────────────────────────────────────────
export function RoutedAbout({ text, settings }) {
  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Morph Target - Small Candidate Portrait inside About Section */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <motion.div
                layoutId="candidate-portrait-frame"
                transition={{ duration: 0.85, ease: CINE_EASE }}
                className="rounded-2xl overflow-hidden shadow-xl border-2 border-algerian-gold mb-6"
                style={{ width: '180px', height: '180px' }}
              >
                <motion.img
                  layoutId="candidate-portrait-image"
                  transition={{ duration: 0.85, ease: CINE_EASE }}
                  src={settings?.hero_portrait_url || '/candidate_portrait.png'}
                  alt="Mr. Emad Rezaikia"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <h3 className="font-tajawal font-black text-xl text-slate-800">
                {settings?.candidate_name || 'الأستاذ عماد رزايقية'}
              </h3>
              <span className="text-xs text-slate-500 font-sans mt-1">
                List 102 | Candidate 02
              </span>
            </div>

            {/* About Content Animating In Staggered / Slide-up */}
            <motion.div
              className="lg:col-span-8 flex flex-col"
              variants={aboutContentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                {text?.about?.title || 'سيرة المترشح الدكتور عماد رزايقية'}
              </h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-algerian-green to-algerian-gold rounded-full mb-6" />
              
              <div className="space-y-6 text-slate-600 leading-relaxed font-tajawal text-lg">
                <p>
                  الأستاذ عماد رزايقية، طبيب استعجالات وناشط جمعوي ونقابي بولاية خنشلة، كرس حياته المهنية والاجتماعية لخدمة المواطن وتقريب الرعاية الصحية.
                </p>
                <p>
                  خلال مسيرته، عمل كطبيب في سلك الحماية المدنية، وأشرف على إطلاق برنامج الاستشفاء المنزلي الفريد لتقديم الدعم للمرضى في منازلهم.
                </p>
              </div>

              <div className="mt-8">
                <Link to="/" className="inline-flex items-center gap-2 text-algerian-green font-bold hover:underline">
                  <ArrowLeft className="h-5 w-5" />
                  <span>العودة للرئيسية</span>
                </Link>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </PageTransition>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Routed Program Component (Target of the Curtain Reveal)
// ─────────────────────────────────────────────────────────────────────────────
export function RoutedProgram({ text }) {
  // Mock program cards
  const programCards = [
    { title: 'ترقية المنظومة الصحية', desc: 'تحديث وتطوير المستشفيات ودعم الاستشفاء المنزلي.' },
    { title: 'التمكين الاقتصادي والشباب', desc: 'خلق فرص العمل والابتكار ودعم المشاريع الناشئة.' },
    { title: 'الحفاظ على الهوية الوطنية', desc: 'حماية الموروث الثقافي والتاريخي لثورة نوفمبر الخالدة.' },
  ];

  return (
    <PageTransition>
      {/* Curtain reveal overlay that lifts up on mount */}
      <CampaignCurtainReveal />

      <div className="min-h-screen pt-32 pb-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight font-tajawal mb-2">
              البرنامج الانتخابي
            </h2>
            <div className="h-1.5 w-24 bg-gradient-to-r from-algerian-green to-algerian-gold rounded-full mx-auto" />
          </div>

          {/* Staggered grid container */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={gridContainerVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            {programCards.map((card, idx) => (
              <motion.div
                key={idx}
                variants={gridCardVariants}
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl relative overflow-hidden group hover:border-algerian-gold/30 hover:shadow-2xl transition-all duration-300"
              >
                {/* Decorative border accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-algerian-green opacity-40 group-hover:bg-algerian-gold transition-colors" />
                
                <h3 className="text-xl font-bold text-slate-800 font-tajawal mb-3">
                  {card.title}
                </h3>
                <p className="text-slate-600 font-tajawal leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 text-center">
            <Link to="/" className="inline-flex items-center gap-2 text-algerian-green font-bold hover:underline">
              <ArrowLeft className="h-5 w-5" />
              <span>العودة للرئيسية</span>
            </Link>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Example Route Switch Wrapper using AnimatePresence
// ─────────────────────────────────────────────────────────────────────────────
export function ExampleRouterApp({ text, settings }) {
  const location = useLocation();

  return (
    <div className="relative min-h-screen overflow-hidden">
      
      {/* Shared Navigation Bar across all pages */}
      <nav className="fixed top-0 inset-x-0 h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 z-30">
        <Link to="/" className="font-tajawal font-black text-xl text-algerian-green">
          {settings?.candidate_name || 'الأستاذ عماد رزايقية'}
        </Link>
        <div className="flex gap-6 font-tajawal font-bold text-sm text-slate-600">
          <Link to="/" className="hover:text-algerian-green transition-colors">الرئيسية</Link>
          <Link to="/about" className="hover:text-algerian-green transition-colors">من أنا</Link>
          <Link to="/program" className="hover:text-algerian-green transition-colors">البرنامج</Link>
        </div>
      </nav>

      {/* AnimatePresence for Page Route Transitions */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<RoutedHero text={text} settings={settings} />} />
          <Route path="/about" element={<RoutedAbout text={text} settings={settings} />} />
          <Route path="/program" element={<RoutedProgram text={text} />} />
        </Routes>
      </AnimatePresence>

    </div>
  );
}
