import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Landmark, GraduationCap, Cpu, HeartHandshake, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { gridContainerVariants, gridCardVariants } from './PageTransition';
import { useTheme } from '../contexts/ThemeContext';
import DynamicSEO from './DynamicSEO';

export default function Program({ lang, text }) {
  const [activePillar, setActivePillar] = useState(null);
  const isRtl = lang === 'ar';
  const { isDark } = useTheme();

  const pillars = [
    {
      id: 'economy',
      icon: <Landmark className="h-8 w-8 text-algerian-green" />,
      colorClass: 'border-algerian-green bg-algerian-green/5',
      title: text.program.pillars.economy.title,
      short: text.program.pillars.economy.short,
      detailed: text.program.pillars.economy.detailed
    },
    {
      id: 'youth',
      icon: <GraduationCap className="h-8 w-8 text-algerian-gold" />,
      colorClass: 'border-algerian-gold bg-algerian-gold/5',
      title: text.program.pillars.youth.title,
      short: text.program.pillars.youth.short,
      detailed: text.program.pillars.youth.detailed
    },
    {
      id: 'digital',
      icon: <Cpu className="h-8 w-8 text-algerian-red" />,
      colorClass: 'border-algerian-red bg-algerian-red/5',
      title: text.program.pillars.digital.title,
      short: text.program.pillars.digital.short,
      detailed: text.program.pillars.digital.detailed
    },
    {
      id: 'justice',
      icon: <HeartHandshake className="h-8 w-8 text-slate-700" />,
      colorClass: 'border-slate-300 bg-slate-50',
      title: text.program.pillars.justice.title,
      short: text.program.pillars.justice.short,
      detailed: text.program.pillars.justice.detailed
    }
  ];

  return (
    <section 
      id="program" 
      className="py-24 relative bg-zellige overflow-hidden min-h-screen"
      style={{ backgroundColor: isDark ? '#02130b' : '#faf8f5' }}
    >
      {/* Dynamic Program SEO Head injection */}
      <DynamicSEO 
        title={isRtl ? 'البرنامج الانتخابي والركائز الأربعة' : 'Electoral Program & Four Pillars'}
        description={isRtl ? 'اطلع على المحاور الأربعة للبرنامج الانتخابي: الاقتصاد، تشبيب الإدارة، الرقمنة، والعدالة الاجتماعية.' : 'Read about the four pillars of the electoral campaign program.'}
        schemaType="ItemPage"
        urlPath="#program"
      />
      {/* Decorative Blob */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-algerian-gold/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight" style={{ color: isDark ? '#e2e8f0' : '#0f172a' }}>
            {text.program.title}
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-algerian-green to-algerian-gold mx-auto rounded-full mb-4" />
          <p className="text-base sm:text-lg" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
            {text.program.subtitle}
          </p>
        </div>

        {/* Pillars Grid */}
        <motion.div 
          variants={gridContainerVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.id}
              variants={gridCardVariants}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActivePillar(pillar)}
              className="rounded-3xl p-8 border shadow-lg hover:shadow-xl cursor-pointer flex flex-col justify-between transition-all group relative overflow-hidden"
              style={{
                backgroundColor: '#ffffff',
                borderColor: 'rgba(226,232,240,1)'
              }}
            >
              {/* Inner Decorative Background Pattern */}
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-slate-100 group-hover:scale-150 group-hover:bg-slate-200/50 transition-all duration-300 -z-0" />
              
              <div className="relative z-10">
                <div className={`p-4 rounded-2xl border w-fit mb-6 ${pillar.colorClass}`}>
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-algerian-green transition-colors" style={{ color: '#1e293b' }}>
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: '#475569' }}>
                  {pillar.short}
                </p>
              </div>

              <div className="flex items-center gap-1 text-sm font-bold text-algerian-green group-hover:text-algerian-red transition-all relative z-10">
                <span>{text.program.readMore}</span>
                {isRtl ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic Modal for Detailed Pillar Information */}
        <AnimatePresence>
          {activePillar && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePillar(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border relative"
                style={{
                  backgroundColor: isDark ? '#03170d' : '#ffffff',
                  borderColor: isDark ? 'rgba(212,175,55,0.2)' : 'rgba(226,232,240,1)'
                }}
              >
                {/* Header Flag Line */}
                <div className="h-2 flex">
                  <div className="bg-algerian-green flex-1" />
                  <div className="bg-white w-4" />
                  <div className="bg-algerian-red flex-1" />
                </div>

                <div className="p-8">
                  {/* Close button */}
                  <button
                    onClick={() => setActivePillar(null)}
                    className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3.5 rounded-2xl border ${activePillar.colorClass}`}>
                      {activePillar.icon}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-algerian-gold tracking-widest block">
                        {text.hero.badgeTitle}
                      </span>
                      <h4 className="text-2xl font-black" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>
                        {activePillar.title}
                      </h4>
                    </div>
                  </div>

                  <p className="text-base leading-relaxed mb-6 font-medium p-4 rounded-2xl border" style={{
                    backgroundColor: isDark ? 'rgba(7,42,25,0.8)' : '#f1f5f9',
                    borderColor: isDark ? 'rgba(212,175,55,0.2)' : '#e2e8f0',
                    color: isDark ? '#94a3b8' : '#475569'
                  }}>
                    {activePillar.short}
                  </p>

                  <div className="prose prose-slate max-w-none leading-relaxed text-sm" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
                    {activePillar.detailed}
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={() => setActivePillar(null)}
                      className="px-6 py-2.5 rounded-xl text-sm font-bold transition-all"
                      style={{
                        backgroundColor: isDark ? 'rgba(7,42,25,0.8)' : '#f1f5f9',
                        color: isDark ? '#e2e8f0' : '#475569'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = isDark ? 'rgba(3,23,13,1)' : '#e2e8f0';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = isDark ? 'rgba(7,42,25,0.8)' : '#f1f5f9';
                      }}
                    >
                      {text.program.close}
                    </button>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
      </section>
  );
}
