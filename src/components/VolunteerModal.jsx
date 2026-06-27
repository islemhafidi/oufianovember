import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Mail, CheckCircle, Loader2, Heart } from 'lucide-react';
import { supabase } from '../utils/supabaseClient';
import { useTheme } from '../contexts/ThemeContext.jsx';

// ─── Input field component ────────────────────────────────
function Field({ label, icon: Icon, type = 'text', value, onChange, placeholder, required, error }) {
  const { isDark } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold font-tajawal" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
        {label} {required && <span style={{ color: '#D21034' }}>*</span>}
      </label>
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all duration-200"
        style={{
          backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#f8fafc',
          borderColor: error
            ? '#D21034'
            : focused
            ? '#006233'
            : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,1)',
          boxShadow: focused ? `0 0 0 3px ${isDark ? 'rgba(0,98,51,0.2)' : 'rgba(0,98,51,0.1)'}` : 'none',
        }}
      >
        <Icon className="h-4 w-4 shrink-0" style={{ color: focused ? '#006233' : isDark ? '#475569' : '#94a3b8' }} />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-sm font-tajawal"
          style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
          dir="rtl"
        />
      </div>
      {error && (
        <span className="text-[11px] font-tajawal" style={{ color: '#D21034' }}>{error}</span>
      )}
    </div>
  );
}

// ─── Main Modal ───────────────────────────────────────────
export default function VolunteerModal({ lang, onClose }) {
  const { isDark } = useTheme();
  const isRtl = lang === 'ar';

  const [form, setForm] = useState({ first_name: '', last_name: '', phone: '', email: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const t = {
    title:        isRtl ? 'تطوع معنا'                     : 'Volunteer With Us',
    subtitle:     isRtl ? 'انضم إلى فريق التغيير وكن جزءاً من التحول الحقيقي' : 'Join the change team and be part of the real transformation',
    firstName:    isRtl ? 'الاسم'                          : 'First Name',
    lastName:     isRtl ? 'اللقب'                          : 'Last Name',
    phone:        isRtl ? 'رقم الهاتف'                     : 'Phone Number',
    email:        isRtl ? 'البريد الإلكتروني'              : 'Email Address',
    submit:       isRtl ? 'تسجيل التطوع'                  : 'Register as Volunteer',
    successTitle: isRtl ? 'شكراً لتطوعك!'                 : 'Thank you for volunteering!',
    successMsg:   isRtl ? 'تم تسجيلك بنجاح. سنتواصل معك قريباً.' : 'You have been successfully registered. We will contact you soon.',
    errRequired:  isRtl ? 'هذا الحقل مطلوب'               : 'This field is required',
    errPhone:     isRtl ? 'رقم هاتف غير صالح'             : 'Invalid phone number',
    errEmail:     isRtl ? 'بريد إلكتروني غير صالح'        : 'Invalid email address',
    errServer:    isRtl ? 'حدث خطأ، حاول مجدداً'         : 'An error occurred, please try again',
  };

  const validate = () => {
    const e = {};
    if (!form.first_name.trim()) e.first_name = t.errRequired;
    if (!form.last_name.trim())  e.last_name  = t.errRequired;
    if (!form.phone.trim())      e.phone = t.errRequired;
    else if (!/^[0-9+\s\-]{7,15}$/.test(form.phone.trim())) e.phone = t.errPhone;
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = t.errEmail;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    try {
      const { error } = await supabase.from('volunteers').insert([{
        first_name: form.first_name.trim(),
        last_name:  form.last_name.trim(),
        phone:      form.phone.trim(),
        email:      form.email.trim() || null,
        created_at: new Date().toISOString(),
      }]);
      if (error) throw error;
      setStatus('success');
    } catch (err) {
      console.error('Volunteer submit error:', err);
      setStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}
        className="w-full max-w-md rounded-3xl border overflow-hidden"
        style={{
          backgroundColor: isDark ? '#03170d' : '#ffffff',
          borderColor: isDark ? 'rgba(212,175,55,0.2)' : 'rgba(226,232,240,1)',
          boxShadow: isDark
            ? '0 24px 80px rgba(0,0,0,0.7)'
            : '0 24px 80px rgba(0,0,0,0.15)',
        }}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* ── Header ── */}
        <div
          className="relative px-6 pt-6 pb-5 flex flex-col items-center text-center"
          style={{
            background: 'linear-gradient(135deg, #006233 0%, #004d28 60%, #9b0e25 100%)',
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
            style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
          >
            <Heart className="h-7 w-7 text-white" />
          </motion.div>

          <h2 className="text-xl font-black text-white font-tajawal leading-tight">{t.title}</h2>
          <p className="text-sm text-white/70 font-tajawal mt-1 leading-relaxed">{t.subtitle}</p>
        </div>

        {/* ── Body ── */}
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 flex flex-col items-center text-center gap-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'rgba(0,98,51,0.1)' }}
              >
                <CheckCircle className="h-10 w-10" style={{ color: '#006233' }} />
              </motion.div>
              <h3 className="text-xl font-black font-tajawal" style={{ color: isDark ? '#e2e8f0' : '#1e293b' }}>
                {t.successTitle}
              </h3>
              <p className="text-sm font-tajawal leading-relaxed" style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                {t.successMsg}
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="mt-2 px-8 py-3 rounded-2xl font-bold text-white text-sm font-tajawal"
                style={{ background: 'linear-gradient(135deg,#006233,#004d28)' }}
              >
                {isRtl ? 'إغلاق' : 'Close'}
              </motion.button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="p-6 flex flex-col gap-4"
            >
              {/* Row: First name + Last name */}
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label={t.firstName}
                  icon={User}
                  value={form.first_name}
                  onChange={(v) => setForm(f => ({ ...f, first_name: v }))}
                  placeholder={isRtl ? 'محمد' : 'John'}
                  required
                  error={errors.first_name}
                />
                <Field
                  label={t.lastName}
                  icon={User}
                  value={form.last_name}
                  onChange={(v) => setForm(f => ({ ...f, last_name: v }))}
                  placeholder={isRtl ? 'بن علي' : 'Doe'}
                  required
                  error={errors.last_name}
                />
              </div>

              <Field
                label={t.phone}
                icon={Phone}
                type="tel"
                value={form.phone}
                onChange={(v) => setForm(f => ({ ...f, phone: v }))}
                placeholder={isRtl ? '0555 123 456' : '+213 555 123 456'}
                required
                error={errors.phone}
              />

              <Field
                label={t.email}
                icon={Mail}
                type="email"
                value={form.email}
                onChange={(v) => setForm(f => ({ ...f, email: v }))}
                placeholder={isRtl ? 'example@email.com' : 'example@email.com'}
                error={errors.email}
              />

              {status === 'error' && (
                <p className="text-xs font-tajawal text-center" style={{ color: '#D21034' }}>
                  {t.errServer}
                </p>
              )}

              <motion.button
                type="submit"
                disabled={status === 'loading'}
                whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl font-black text-white font-tajawal text-sm mt-1 transition-opacity"
                style={{
                  background: 'linear-gradient(135deg, #006233, #004d28)',
                  opacity: status === 'loading' ? 0.7 : 1,
                  boxShadow: '0 4px 16px rgba(0,98,51,0.3)',
                }}
              >
                {status === 'loading' ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <Heart className="h-4 w-4" />
                    {t.submit}
                  </>
                )}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
