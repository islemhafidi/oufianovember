import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Target } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function VotingProgress({ currentVotes, targetVotes = 2500 }) {
  const { isDark } = useTheme();
  const [animatedVotes, setAnimatedVotes] = useState(0);
  const percentage = (currentVotes / targetVotes) * 100;
  // Ensure a minimum visible width of 4% if there are votes, so it is physically visible on screen
  const progress = currentVotes > 0 ? Math.max(percentage, 4) : 0;

  useEffect(() => {
    setAnimatedVotes(0);
    const timer = setTimeout(() => {
      setAnimatedVotes(currentVotes);
    }, 100);
    return () => clearTimeout(timer);
  }, [currentVotes]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      className="w-full max-w-lg mx-auto py-5 px-6 rounded-3xl border backdrop-blur-md shadow-2xl"
      dir="rtl"
      style={{
        backgroundColor: isDark ? 'rgba(3, 23, 13, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        borderColor: isDark ? 'rgba(212, 175, 55, 0.45)' : 'rgba(0, 98, 51, 0.3)',
        boxShadow: isDark 
          ? '0 25px 60px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.06)'
          : '0 25px 50px rgba(0, 98, 51, 0.08)',
      }}
    >
      <div className="flex flex-col gap-4">
        {/* Info Header */}
        <div className="flex items-center justify-between">
          {/* Current Votes count */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ backgroundColor: isDark ? 'rgba(212,175,55,0.15)' : 'rgba(0,98,51,0.08)' }}>
              <Users className="w-4.5 h-4.5" style={{ color: isDark ? '#D4AF37' : '#006233' }} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold font-tajawal uppercase tracking-wider" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
                المصوتون حالياً
              </span>
              <motion.span
                key={currentVotes}
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.4 }}
                className="text-xl font-black font-tajawal leading-none mt-0.5"
                style={{ color: isDark ? '#ffffff' : '#0f172a' }}
              >
                {animatedVotes.toLocaleString()}
              </motion.span>
            </div>
          </div>

          {/* Target Votes */}
          <div className="flex items-center gap-2.5 text-left">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold font-tajawal uppercase tracking-wider" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
                الهدف المخطط له
              </span>
              <span className="text-lg font-black font-tajawal mt-0.5" style={{ color: isDark ? '#D4AF37' : '#006233' }}>
                {targetVotes.toLocaleString()}
              </span>
            </div>
            <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ backgroundColor: isDark ? 'rgba(212,175,55,0.15)' : 'rgba(0,98,51,0.06)' }}>
              <Target className="w-4.5 h-4.5" style={{ color: isDark ? '#D4AF37' : '#006233' }} />
            </div>
          </div>
        </div>

        {/* Progress Bar Container */}
        <div className="relative pt-1">
          {/* Progress Bar Track */}
          <div 
            className="h-3.5 w-full rounded-full overflow-hidden border p-[2px]"
            style={{ 
              backgroundColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)',
              borderColor: isDark ? 'rgba(212,175,55,0.3)' : 'rgba(0,98,51,0.15)'
            }}
          >
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
              className="h-full rounded-full relative"
              style={{
                background: 'linear-gradient(90deg, #10B981 0%, #D4AF37 50%, #D21034 100%)',
                boxShadow: isDark ? '0 0 14px rgba(16, 185, 129, 0.8)' : 'none',
              }}
            >
              {/* Shiny animated overlay inside the progress fill */}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.35)_50%,transparent_100%)] bg-[size:200%_100%] animate-pulse" />
            </motion.div>
          </div>
          
          {/* Percentage badge floating under the bar */}
          <div className="flex justify-between items-center mt-3">
            <span className="text-[10px] font-bold font-tajawal" style={{ color: isDark ? '#64748b' : '#64748b' }}>
              معدل التقدم نحو الهدف
            </span>
            <span className="text-xs font-black font-tajawal px-2.5 py-0.5 rounded-lg" style={{ 
              color: isDark ? '#D4AF37' : '#006233',
              backgroundColor: isDark ? 'rgba(212,175,55,0.12)' : 'rgba(0,98,51,0.06)'
            }}>
              {percentage.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
