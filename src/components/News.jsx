import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ArrowRight, ArrowLeft, X, Newspaper, Loader2 } from 'lucide-react';
import { useArticles } from '../hooks/useArticles';
import { useTheme } from '../contexts/ThemeContext';

// Format a UTC date string into a human-readable date
function formatDate(dateStr, lang) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString(
      lang === 'ar' ? 'ar-DZ' : 'en-GB',
      { year: 'numeric', month: 'long', day: 'numeric' }
    );
  } catch {
    return dateStr;
  }
}

export default function News({ lang, text }) {
  const [activeNews, setActiveNews] = useState(null);
  const isRtl = lang === 'ar';
  const { isDark } = useTheme();
  const { articles, loading, error } = useArticles();

  // Map DB articles to display shape
  const displayItems = articles.map((a) => ({
    id: a.id,
    date: formatDate(a.published_at, lang),
    title: lang === 'ar' ? a.title_ar : a.title_en,
    summary: lang === 'ar' ? a.summary_ar : a.summary_en,
    fullText: lang === 'ar' ? a.body_ar : a.body_en,
    cover_url: a.cover_url,
  }));

  // Fallback to static translations if DB returned nothing
  const items = displayItems.length > 0 ? displayItems : (text.news.list || []);

  return (
    <section 
      id="news" 
      className="py-24 relative overflow-hidden min-h-screen"
      style={{ backgroundColor: isDark ? '#02130b' : '#ffffff' }}
    >
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-algerian-green/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight" style={{ color: isDark ? '#e2e8f0' : '#0f172a' }}>
            {text.news.title}
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-algerian-green to-algerian-gold mx-auto rounded-full mb-4" />
          <p className="text-base sm:text-lg" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
            {text.news.subtitle}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-10 w-10 text-algerian-green animate-spin" />
          </div>
        )}

        {/* Error State */}
        {!loading && error && items.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <p>{lang === 'ar' ? 'تعذر تحميل الأخبار.' : 'Could not load news.'}</p>
          </div>
        )}

        {/* News Grid */}
        {!loading && items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {items.map((item) => (
              <motion.article
                key={item.id}
                whileHover={{ y: -6 }}
                className="rounded-3xl overflow-hidden shadow-md flex flex-col justify-between hover:shadow-lg transition-all group border"
              style={{
                backgroundColor: isDark ? 'rgba(3,23,13,0.8)' : '#f8fafc',
                borderColor: isDark ? 'rgba(212,175,55,0.2)' : 'rgba(226,232,240,1)'
              }}
              >
                {/* Cover image if present */}
                {item.cover_url && (
                  <div className="w-full h-44 overflow-hidden">
                    <img
                      src={item.cover_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                      width={400}
                      height={176}
                      style={{ aspectRatio: '400/176' }}
                    />
                  </div>
                )}

                <div className="p-6 sm:p-8">
                  {/* Date Tag */}
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold mb-4">
                    <Calendar className="h-4 w-4 text-algerian-gold" />
                    <span>{item.date}</span>
                  </div>

                  <h3 className="text-lg font-bold mb-3 group-hover:text-algerian-green transition-colors line-clamp-2" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed line-clamp-3" style={{ color: isDark ? '#94a3b8' : '#475569' }}>
                    {item.summary}
                  </p>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0">
                  <button
                    onClick={() => setActiveNews(item)}
                    className="w-full flex items-center justify-center gap-2 font-bold text-xs py-3 px-4 rounded-xl hover:bg-algerian-green hover:text-white hover:border-algerian-green transition-all border"
                    style={{
                      backgroundColor: isDark ? '#03170d' : '#ffffff',
                      borderColor: isDark ? 'rgba(212,175,55,0.2)' : 'rgba(226,232,240,1)',
                      color: isDark ? '#e2e8f0' : '#374151'
                    }}
                  >
                    <span>{text.news.readMore}</span>
                    {isRtl ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Modal Overlay */}
        <AnimatePresence>
          {activeNews && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveNews(null)}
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
                {/* Visual Flag Accents */}
                <div className="h-2 flex">
                  <div className="bg-algerian-green flex-1" />
                  <div className="bg-white w-4" />
                  <div className="bg-algerian-red flex-1" />
                </div>

                {/* Cover image in modal */}
                {activeNews.cover_url && (
                  <img
                    src={activeNews.cover_url}
                    alt={activeNews.title}
                    className="w-full h-52 object-cover"
                    loading="lazy"
                    decoding="async"
                    width={600}
                    height={208}
                    style={{ aspectRatio: '600/208' }}
                  />
                )}

                <div className="p-8">
                  {/* Close button */}
                  <button
                    onClick={() => setActiveNews(null)}
                    aria-label={lang === 'ar' ? 'إغلاق النافذة' : 'Close modal'}
                    className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="flex items-center gap-2.5 text-xs text-slate-400 font-bold mb-4">
                    <Calendar className="h-4 w-4 text-algerian-gold" />
                    <span>{activeNews.date}</span>
                    <span className="text-slate-200">|</span>
                    <span className="flex items-center gap-1 text-algerian-green">
                      <Newspaper className="h-3.5 w-3.5" />
                      {text.nav.news}
                    </span>
                  </div>

                  <h4 className="text-2xl font-black mb-6 leading-tight" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>
                    {activeNews.title}
                  </h4>

                  <div className="prose prose-slate max-w-none leading-relaxed text-sm p-6 rounded-2xl border mb-6 whitespace-pre-wrap" style={{
                    backgroundColor: isDark ? 'rgba(7,42,25,0.8)' : '#f1f5f9',
                    borderColor: isDark ? 'rgba(212,175,55,0.2)' : '#e2e8f0',
                    color: isDark ? '#94a3b8' : '#475569'
                  }}>
                    {activeNews.fullText}
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => setActiveNews(null)}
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
