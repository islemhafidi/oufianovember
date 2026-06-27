import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Public page components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CampaignVideoSection from './components/CampaignVideoSection';
import Program from './components/Program';
import News from './components/News';
import VotingSimulator from './components/VotingSimulator';
import Footer from './components/Footer';
import VolunteerModal from './components/VolunteerModal';
import SEOHelmet from './components/SEOHelmet';

// Admin pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminSettings from './pages/admin/AdminSettings';
import AdminArticles from './pages/admin/AdminArticles';
import AdminArticleEditor from './pages/admin/AdminArticleEditor';
import AdminVoters from './pages/admin/AdminVoters';
import AdminMap from './pages/admin/AdminMap';
import AdminVolunteers from './pages/admin/AdminVolunteers';

// Hooks & Translations
import { translations } from './utils/translations';
import { useSettings } from './hooks/useSettings';
import { updateSettings } from './hooks/useAdmin';

// ─── Main Landing Page (All public pages stacked) ──────────────────────────────
function LandingPage() {
  const [lang, setLang] = useState('ar');
  const text = translations[lang];
  const [showVotingModal, setShowVotingModal] = useState(true);
  const [showVolunteerModal, setShowVolunteerModal] = useState(false);
  const [refreshVotes, setRefreshVotes] = useState(0);

  // Fetch live settings from Supabase
  const { settings } = useSettings();

  const refreshVoteCount = () => {
    setRefreshVotes((prev) => prev + 1);
  };

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  // Self-healing DB update: change portrait path to .webp if it's still .png in Supabase settings
  useEffect(() => {
    if (settings && settings.hero_portrait_url === '/candidate_portrait.png') {
      updateSettings({ hero_portrait_url: '/candidate_portrait.webp' })
        .then(() => console.log('Automatically synced Supabase settings to use WEBP candidate portrait.'))
        .catch((err) => console.warn('Could not sync DB settings portrait (expected in demo RLS):', err.message));
    }
  }, [settings]);

  return (
    <div className={`min-h-screen text-slate-800 antialiased pb-24 md:pb-0 ${
      lang === 'ar' ? 'font-arabic' : 'font-english'
    }`}>
      {/* Advanced Technical SEO & Meta Manager */}
      <SEOHelmet lang={lang} settings={settings} />

      {/* Sticky Navigation Bar */}
      <Navbar lang={lang} setLang={setLang} text={text} setShowVoting={setShowVotingModal} setShowVolunteer={setShowVolunteerModal} settings={settings} />

      {/* Semantic Main Content Area */}
      <main>
        {/* Hero Presentation Page */}
        <Hero lang={lang} text={text} setShowVoting={setShowVotingModal} refreshTrigger={refreshVotes} settings={settings} />

        {/* Dedicated Campaign Video Section */}
        <CampaignVideoSection lang={lang} text={text} settings={settings} />

        {/* Storytelling Biography */}
        <About lang={lang} text={text} />

        {/* Electoral Grid Program */}
        <Program lang={lang} text={text} />

        {/* Campaign Milestones and News */}
        <News lang={lang} text={text} />
      </main>

      {/* Secure E-Voting Demo Simulator (Rendered as Popup Modal) */}
      <AnimatePresence>
        {showVotingModal && (
          <VotingSimulator
            lang={lang}
            text={text}
            onClose={() => setShowVotingModal(false)}
            onVoteSuccess={refreshVoteCount}
            settings={settings}
          />
        )}
      </AnimatePresence>

      {/* Volunteer Registration Modal */}
      <AnimatePresence>
        {showVolunteerModal && (
          <VolunteerModal
            lang={lang}
            onClose={() => setShowVolunteerModal(false)}
          />
        )}
      </AnimatePresence>

      {/* Campaign Footer Links and Slogans */}
      <Footer lang={lang} text={text} setShowVoting={setShowVotingModal} settings={settings} />
    </div>
  );
}

// ─── Main Routed App ───────────────────────────────────────────────────────────
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin panel (nested routes) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="map" element={<AdminMap />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="articles" element={<AdminArticles />} />
          <Route path="articles/new" element={<AdminArticleEditor />} />
          <Route path="articles/:id" element={<AdminArticleEditor />} />
          <Route path="voters" element={<AdminVoters />} />
          <Route path="volunteers" element={<AdminVolunteers />} />
        </Route>

        {/* Public site layout handles fallback routes */}
        <Route path="/*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
