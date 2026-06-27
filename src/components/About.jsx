import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield, Sparkles, BookOpen, Compass } from 'lucide-react';
import { CINE_EASE } from './PageTransition';
import { useTheme } from '../contexts/ThemeContext';


export default function About({ lang, text }) {
  const isRtl = lang === 'ar';
  const { isDark } = useTheme();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Calculate sliding movement down the biography text
  const lineY = useTransform(scrollYProgress, [0.15, 0.85], [0, 320]);
  const lineOpacity = useTransform(scrollYProgress, [0.1, 0.2, 0.8, 0.9], [0, 1, 1, 0]);
  const values = [
    {
      icon: <Shield className="h-6 w-6 text-algerian-gold" />,
      title: text.about.sovereignty,
      description: text.about.sovereigntyDesc
    },
    {
      icon: <Sparkles className="h-6 w-6 text-algerian-green" />,
      title: text.about.development,
      description: text.about.developmentDesc
    },
    {
      icon: <BookOpen className="h-6 w-6 text-algerian-red" />,
      title: text.about.heritage,
      description: text.about.heritageDesc
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section 
      id="about" 
      className="py-24 relative overflow-hidden min-h-screen" 
      style={{ backgroundColor: isDark ? '#02130b' : '#ffffff' }}
    >
      {/* Decorative Elements */}
      <div 
        className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -z-10" 
        style={{ backgroundColor: isDark ? 'rgba(0,98,51,0.1)' : 'rgba(0,98,51,0.05)' }} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Biography Text Column */}
          <motion.div 
            ref={containerRef}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className={`lg:col-span-7 relative ${isRtl ? 'pr-8' : 'pl-8'}`}
          >
            {/* Dynamic Gold Line Track */}
            <div 
              className={`absolute ${isRtl ? 'right-0' : 'left-0'} top-3 bottom-3 w-1 rounded-full hidden lg:block`}
              style={{ backgroundColor: isDark ? '#1e293b' : '#f1f5f9' }}
            >
              {/* Dynamic Sliding Gold Line */}
              <motion.div
                className="absolute w-full bg-gradient-to-b from-[#D4AF37] to-[#D4AF37]/10 rounded-full"
                style={{
                  height: '120px',
                  y: lineY,
                  opacity: lineOpacity,
                  boxShadow: '0 0 8px rgba(212,175,55,0.3)',
                }}
              />
            </div>
            <motion.div variants={itemVariants}>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-6">
                {/* Candidate Photo (Morph Target) */}
                <motion.div 
                  className="rounded-2xl overflow-hidden shadow-md border-2 border-algerian-gold shrink-0 w-32 h-32 md:w-36 md:h-36 relative z-10"
                >
                  <motion.img 
                    src="/candidate_portrait.png" 
                    alt={isRtl ? 'الأستاذ عماد رزايقية' : 'Mr. Emad Rezaikia'} 
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                
                <div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2" style={{ color: isDark ? '#e2e8f0' : '#0f172a' }}>
                    {text.about.title}
                  </h2>
                  <div className="h-1.5 w-24 bg-gradient-to-r from-algerian-green to-algerian-gold rounded-full mb-4" />
                  <p className="text-lg font-semibold" style={{ color: isDark ? '#D4AF37' : '#006233' }}>
                    {text.about.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6 leading-relaxed" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
              <p>{text.about.p1}</p>
              <p>{text.about.p2}</p>
              <p>{text.about.p3}</p>
            </motion.div>


          </motion.div>

          {/* Pillars & November Values Column */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="lg:col-span-5"
          >
            <motion.div 
              variants={itemVariants} 
              className="p-8 rounded-3xl border shadow-xl relative overflow-hidden"
              style={{
                backgroundColor: isDark ? 'rgba(3,23,13,0.8)' : 'rgba(248,250,252,0.5)',
                borderColor: isDark ? 'rgba(212,175,55,0.2)' : 'rgba(226,232,240,1)'
              }}
            >
              {/* Flag Accent Strip */}
              <div className="absolute top-0 left-0 right-0 h-1.5 flex">
                <div className="bg-algerian-green flex-1" />
                <div className="bg-white w-4" />
                <div className="bg-algerian-red flex-1" />
              </div>

              <div className="flex items-center gap-3 mb-6 mt-2">
                <div className="bg-algerian-gold/10 p-2 rounded-xl border border-algerian-gold/20">
                  <Compass className="h-6 w-6 text-algerian-gold" />
                </div>
                <h3 className="text-xl font-bold" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>
                  {text.about.novemberValues}
                </h3>
              </div>

              <div className="space-y-6">
                {values.map((val, idx) => (
                  <motion.div 
                    key={idx} 
                    variants={itemVariants}
                    className="flex gap-4 p-4 rounded-2xl shadow-sm border hover:shadow-md transition-all group"
                    style={{
                      backgroundColor: isDark ? 'rgba(7,42,25,0.8)' : '#ffffff',
                      borderColor: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(226,232,240,1)'
                    }}
                  >
                    <div 
                      className="flex-shrink-0 p-3 rounded-xl border group-hover:bg-slate-100 transition-colors"
                      style={{
                        backgroundColor: isDark ? 'rgba(3,23,13,0.8)' : '#f8fafc',
                        borderColor: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(226,232,240,1)'
                      }}
                    >
                      {val.icon}
                    </div>
                    <div>
                      <h4 
                        className="text-base font-bold mb-1 transition-colors"
                        style={{ 
                          color: isDark ? '#e2e8f0' : '#1e293b', 
                          '&:hover': { color: isDark ? '#D4AF37' : '#006233' } 
                        }}
                      >
                        {val.title}
                      </h4>
                      <p className="text-sm leading-normal" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                        {val.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
      </section>
  );
}
