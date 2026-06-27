import React from 'react';
import { motion } from 'framer-motion';
import FacebookVideoEmbed from './FacebookVideoEmbed';
import { useTheme } from '../contexts/ThemeContext';

export default function CampaignVideoSection({ lang, text, settings }) {
  const isRtl = lang === 'ar';
  const { isDark } = useTheme();

  return (
    <section 
      id="campaign-video" 
      className="py-24 relative overflow-hidden" 
      style={{ 
        backgroundColor: isDark ? '#02130b' : '#faf8f5', 
        borderBottomWidth: '1px',
        borderBottomColor: isDark ? 'rgba(212, 175, 55, 0.1)' : 'rgba(226, 232, 240, 1)'
      }}>
      {/* Motion Background Elements */}
      
      {/* Animated gradient orbs */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0], 
          y: [0, -50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full -z-10 pointer-events-none"
        style={{ 
          background: isDark ? 'radial-gradient(circle, rgba(0, 98, 51, 0.2) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(0, 98, 51, 0.1) 0%, transparent 70%)',
          filter: 'blur(80px)'
        }}
      />
      <motion.div 
        animate={{ 
          x: [0, -100, 0], 
          y: [0, 50, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 25, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full -z-10 pointer-events-none"
        style={{ 
          background: isDark ? 'radial-gradient(circle, rgba(212, 175, 55, 0.2) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
          filter: 'blur(80px)'
        }}
      />
      <motion.div 
        animate={{ 
          x: [0, 50, 0], 
          y: [0, 100, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ 
          duration: 18, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 4
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full -z-10 pointer-events-none"
        style={{ 
          background: isDark ? 'radial-gradient(circle, rgba(210, 16, 52, 0.15) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(210, 16, 52, 0.08) 0%, transparent 70%)',
          filter: 'blur(100px)'
        }}
      />

      {/* Subtle geometric pattern overlay */}
      <div className="absolute inset-0 opacity-30 -z-10" style={{ 
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23006233' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-3 text-xs sm:text-sm font-semibold tracking-wider rounded-full font-tajawal"
            style={{ 
              color: isDark ? '#D4AF37' : '#006233', 
              backgroundColor: isDark ? 'rgba(212,175,55,0.1)' : 'rgba(0,98,51,0.05)',
              borderColor: isDark ? 'rgba(212,175,55,0.2)' : 'rgba(0,98,51,0.1)',
              borderWidth: '1px'
            }}
          >
            {isRtl ? 'عرض الفيديو التعريفي' : 'Video Presentation'}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight font-tajawal mb-6 leading-tight"
            style={{ color: isDark ? '#e2e8f0' : '#0f172a' }}
          >
            {isRtl ? 'الفيديو التعريفي بالأستاذ عماد رزايقية' : 'Introductory Video of Mr. Emad Rezaikia'}
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="h-1.5 w-32 bg-gradient-to-r from-algerian-green via-algerian-gold to-algerian-red mx-auto rounded-full mb-6" 
          />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base sm:text-lg font-tajawal leading-relaxed"
            style={{ color: isDark ? '#94a3b8' : '#475569' }}
          >
            {isRtl 
              ? 'شاهد الكلمة الكاملة للأستاذ ورؤيته المتكاملة لعصرنة الخدمات العامة وتمكين الشباب والنهوض بالوطن' 
              : 'Watch the full speech of the teacher and his integrated vision for modernizing public services, empowering youth, and nation-building.'}
          </motion.p>
        </div>

        {/* Large Cinematic Video Embed Container */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="w-full max-w-[420px] mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10"
          style={{
            backgroundColor: isDark ? '#03170d' : '#ffffff',
            borderWidth: '4px',
            borderColor: isDark ? 'rgba(212,175,55,0.3)' : '#ffffff',
            padding: '8px',
            boxShadow: isDark 
              ? '0 40px 80px -20px rgba(0, 0, 0, 0.5), 0 0 1px 1px rgba(212,175,55,0.1)' 
              : '0 40px 80px -20px rgba(0, 98, 51, 0.12), 0 0 1px 1px rgba(0,0,0,0.02)'
          }}
        >
          <FacebookVideoEmbed 
            videoUrl={settings?.campaign_video_url || "https://www.facebook.com/facebook/videos/10153231379943569/"}
            thumbnailUrl="/candidate_portrait.png"
            title={isRtl ? 'الفيديو التعريفي بالأستاذ عماد رزايقية' : 'Introductory Video of Mr. Emad Rezaikia'}
          />
        </motion.div>
      </div>
    </section>
  );
}
