import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, CheckCircle, Lock, X } from 'lucide-react';
import { submitVote } from '../utils/supabaseService';
import { useTheme } from '../contexts/ThemeContext';

const ALGERIA_WILAYAS = [
  { code: 1, nameAr: 'أدرار', nameEn: 'Adrar' },
  { code: 2, nameAr: 'الشلف', nameEn: 'Chlef' },
  { code: 3, nameAr: 'الأغواط', nameEn: 'Laghouat' },
  { code: 4, nameAr: 'أم البواقي', nameEn: 'Oum El Bouaghi' },
  { code: 5, nameAr: 'باتنة', nameEn: 'Batna' },
  { code: 6, nameAr: 'بجاية', nameEn: 'Béjaïa' },
  { code: 7, nameAr: 'بسكرة', nameEn: 'Biskra' },
  { code: 8, nameAr: 'بشار', nameEn: 'Béchar' },
  { code: 9, nameAr: 'البليدة', nameEn: 'Blida' },
  { code: 10, nameAr: 'البويرة', nameEn: 'Bouira' },
  { code: 11, nameAr: 'تمنراست', nameEn: 'Tamanrasset' },
  { code: 12, nameAr: 'تبسة', nameEn: 'Tébessa' },
  { code: 13, nameAr: 'تلمسان', nameEn: 'Tlemcen' },
  { code: 14, nameAr: 'تيارت', nameEn: 'Tiaret' },
  { code: 15, nameAr: 'تيزي وزو', nameEn: 'Tizi Ouzou' },
  { code: 16, nameAr: 'الجزائر', nameEn: 'Algiers' },
  { code: 17, nameAr: 'الجلفة', nameEn: 'Djelfa' },
  { code: 18, nameAr: 'جيجل', nameEn: 'Jijel' },
  { code: 19, nameAr: 'سطيف', nameEn: 'Sétif' },
  { code: 20, nameAr: 'سعيدة', nameEn: 'Saïda' },
  { code: 21, nameAr: 'سكيكدة', nameEn: 'Skikda' },
  { code: 22, nameAr: 'سيدي بلعباس', nameEn: 'Sidi Bel Abbès' },
  { code: 23, nameAr: 'عنابة', nameEn: 'Annaba' },
  { code: 24, nameAr: 'قالمة', nameEn: 'Guelma' },
  { code: 25, nameAr: 'قسنطينة', nameEn: 'Constantine' },
  { code: 26, nameAr: 'المدية', nameEn: 'Médéa' },
  { code: 27, nameAr: 'مستغانم', nameEn: 'Mostaganem' },
  { code: 28, nameAr: 'المسيلة', nameEn: 'M\'Sila' },
  { code: 29, nameAr: 'معسكر', nameEn: 'Mascara' },
  { code: 30, nameAr: 'ورقلة', nameEn: 'Ouargla' },
  { code: 31, nameAr: 'وهران', nameEn: 'Oran' },
  { code: 32, nameAr: 'البيض', nameEn: 'El Bayadh' },
  { code: 33, nameAr: 'إليزي', nameEn: 'Illizi' },
  { code: 34, nameAr: 'برج بوعريريج', nameEn: 'Bordj Bou Arréridj' },
  { code: 35, nameAr: 'بومرداس', nameEn: 'Boumerdès' },
  { code: 36, nameAr: 'الطارف', nameEn: 'El Tarf' },
  { code: 37, nameAr: 'تندوف', nameEn: 'Tindouf' },
  { code: 38, nameAr: 'تيسمسيلت', nameEn: 'Tissemsilt' },
  { code: 39, nameAr: 'الوادي', nameEn: 'El Oued' },
  { code: 40, nameAr: 'خنشلة', nameEn: 'Khenchela' },
  { code: 41, nameAr: 'سوق أهراس', nameEn: 'Souk Ahras' },
  { code: 42, nameAr: 'تيبازة', nameEn: 'Tipaza' },
  { code: 43, nameAr: 'ميلة', nameEn: 'Mila' },
  { code: 44, nameAr: 'عين الدفلى', nameEn: 'Aïn Defla' },
  { code: 45, nameAr: 'النعامة', nameEn: 'Naâma' },
  { code: 46, nameAr: 'عين تموشنت', nameEn: 'Aïn Témouchent' },
  { code: 47, nameAr: 'غرداية', nameEn: 'Ghardaïa' },
  { code: 48, nameAr: 'غليزان', nameEn: 'Relizane' },
  { code: 49, nameAr: 'تيميمون', nameEn: 'Timimoun' },
  { code: 50, nameAr: 'برج باجي مختار', nameEn: 'Bordj Badji Mokhtar' },
  { code: 51, nameAr: 'أولاد جلال', nameEn: 'Ouled Djellal' },
  { code: 52, nameAr: 'بني عباس', nameEn: 'Béni Abbès' },
  { code: 53, nameAr: 'عين صالح', nameEn: 'In Salah' },
  { code: 54, nameAr: 'عين قزام', nameEn: 'In Guezzam' },
  { code: 55, nameAr: 'تقرت', nameEn: 'Touggourt' },
  { code: 56, nameAr: 'جانت', nameEn: 'Djanet' },
  { code: 57, nameAr: 'المغير', nameEn: 'El M\'Ghair' },
  { code: 58, nameAr: 'المنيعة', nameEn: 'El Meniaa' }
];

const KHENCHELA_MUNICIPALITIES = [
  { nameAr: 'خنشلة', nameEn: 'Khenchela' },
  { nameAr: 'الحامة', nameEn: 'El Hamma' },
  { nameAr: 'قايس', nameEn: 'Kais' },
  { nameAr: 'بغاي', nameEn: 'Baghai' },
  { nameAr: 'انسيغة', nameEn: 'Ensigha' },
  { nameAr: 'تامزة', nameEn: 'Tamza' },
  { nameAr: 'عين الطويلة', nameEn: 'Ain Touila' },
  { nameAr: 'متوسة', nameEn: 'Mtoussa' },
  { nameAr: 'تاوزيانت', nameEn: 'Taouzient' },
  { nameAr: 'بوحمامة', nameEn: 'Bouhmama' },
  { nameAr: 'يابوس', nameEn: 'Yabous' },
  { nameAr: 'الرميلة', nameEn: 'Remila' },
  { nameAr: 'شيلية', nameEn: 'Chelia' },
  { nameAr: 'أولاد رشاش', nameEn: 'Ouled Rechache' },
  { nameAr: 'المحمل', nameEn: 'El Mahmal' },
  { nameAr: 'بابار', nameEn: 'Babar' },
  { nameAr: 'ششار', nameEn: 'Chechar' },
  { nameAr: 'خيران', nameEn: 'Khirane' },
  { nameAr: 'جلال', nameEn: 'Djellal' },
  { nameAr: 'الولجة', nameEn: 'El Ouldja' },
  { nameAr: 'مسارة', nameEn: 'M\'Sara' }
].sort((a, b) => a.nameAr.localeCompare(b.nameAr, 'ar'));

export default function VotingSimulator({ lang, text, onClose, onVoteSuccess, settings }) {
  const { isDark } = useTheme();
  const listNum = settings?.list_number ?? 102;
  const candidateNum = settings?.candidate_number ?? 2;
  const candidateName = settings?.candidate_name ?? 'عماد رزايقية';
  const candidateNameEn = settings?.candidate_name_en ?? 'Emad Rezaikia';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    municipality: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Basic Validation
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage(lang === 'ar' ? 'يرجى إدخال الاسم ورقم الهاتف' : 'Please enter your name and phone number');
      return;
    }
    if (!formData.municipality) {
      setErrorMessage(lang === 'ar' ? 'يرجى اختيار البلدية' : 'Please select your municipality');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        idNumber: formData.phone, // Use phone as ID
        listSelected: listNum,
        candidateNumber: candidateNum,
        candidateName: candidateName,
        wilayaCode: 40,
        wilayaName: 'خنشلة',
        municipalityName: formData.municipality,
      };
      
      const response = await submitVote(payload);
      
      if (response.success) {
        setIsSuccess(true);
        if (onVoteSuccess) {
          onVoteSuccess();
        }
      } else {
        setErrorMessage(response.error || 'Something went wrong.');
      }
    } catch (err) {
      setErrorMessage('Network error, please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      municipality: '',
    });
    setIsSuccess(false);
    setErrorMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-2xl mx-auto sm:my-8 relative">
        
        {/* Outer Form Box - Mobile-friendly */}
        <motion.div 
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          className="rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden relative flex flex-col max-h-[90vh] sm:max-h-[85vh]"
          style={{ 
            backgroundColor: isDark ? '#03170d' : '#ffffff',
            borderColor: isDark ? 'rgba(212,175,55,0.3)' : 'rgba(226,232,240,1)'
          }}
        >
          
          {/* Top Security Header */}
          <div className="bg-gradient-to-r from-algerian-green via-[#007a40] to-algerian-dark text-white px-4 sm:px-8 py-4 flex items-center justify-between border-b border-algerian-gold/20">
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="flex-1 flex justify-center items-center gap-2">
              <Lock className="h-4 w-4 text-algerian-gold" />
              <span className="text-sm font-bold font-tajawal tracking-wide">
                {text.voting.voteNotice}
              </span>
            </div>
            
            <div className="sm:hidden w-9" />
          </div>

          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="voting-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleFormSubmit}
                className="p-4 sm:p-10 space-y-6 overflow-y-auto flex-1"
              >
                {/* Instruction alert */}
                <div className="flex gap-3 p-4 rounded-2xl" style={{ 
                  backgroundColor: isDark ? 'rgba(245,158,11,0.08)' : '#fffbeb', 
                  borderColor: isDark ? 'rgba(245,158,11,0.3)' : '#fef3c7',
                  borderWidth: 1,
                  color: isDark ? '#fcd34d' : '#92400e'
                }}>
                  <Shield className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: isDark ? '#f59e0b' : '#d97706' }} />
                  <p className="leading-relaxed text-sm font-tajawal">{text.voting.instruction}</p>
                </div>

                {/* Input Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-2 font-tajawal" style={{ color: isDark ? '#e2e8f0' : '#374151' }}>
                      {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder={lang === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                      className="w-full px-4 py-3 rounded-xl text-sm font-medium font-tajawal transition-all"
                      style={{ 
                        backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#f9fafb', 
                        borderWidth: 2, 
                        borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb', 
                        color: isDark ? '#f1f5f9' : '#111827',
                        outline: 'none'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#006233';
                        e.target.style.boxShadow = '0 0 0 3px rgba(0, 98, 51, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 font-tajawal" style={{ color: isDark ? '#e2e8f0' : '#374151' }}>
                      {lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder={lang === 'ar' ? 'أدخل رقم هاتفك' : 'Enter your phone number'}
                      inputMode="tel"
                      className="w-full px-4 py-3 rounded-xl text-sm font-medium font-tajawal transition-all tracking-wider"
                      style={{ 
                        backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#f9fafb', 
                        borderWidth: 2, 
                        borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb', 
                        color: isDark ? '#f1f5f9' : '#111827',
                        outline: 'none'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#006233';
                        e.target.style.boxShadow = '0 0 0 3px rgba(0, 98, 51, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>

                  {/* Municipality Select */}
                  <div>
                    <label className="block text-sm font-bold mb-2 font-tajawal" style={{ color: isDark ? '#e2e8f0' : '#374151' }}>
                      {lang === 'ar' ? 'البلدية' : 'Municipality'} <span style={{ color: '#D21034' }}>*</span>
                    </label>
                    <select
                      name="municipality"
                      value={formData.municipality}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm font-medium font-tajawal transition-all appearance-none cursor-pointer"
                      style={{
                        backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#f9fafb',
                        borderWidth: 2,
                        borderColor: formData.municipality ? '#006233' : (isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb'),
                        color: formData.municipality ? (isDark ? '#f1f5f9' : '#111827') : (isDark ? '#64748b' : '#9ca3af'),
                        outline: 'none',
                        direction: lang === 'ar' ? 'rtl' : 'ltr',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#006233';
                        e.target.style.boxShadow = '0 0 0 3px rgba(0, 98, 51, 0.1)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = formData.municipality ? '#006233' : (isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb');
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="" disabled>
                        {lang === 'ar' ? '— اختر البلدية —' : '— Select Municipality —'}
                      </option>
                      {KHENCHELA_MUNICIPALITIES.map((m) => (
                        <option key={m.nameAr} value={m.nameAr}>
                          {lang === 'ar' ? m.nameAr : m.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Fixed Selection Display */}
                <div className="p-6 rounded-2xl border-2" style={{ 
                  backgroundColor: isDark ? 'rgba(0,98,51,0.1)' : 'rgba(0,98,51,0.05)',
                  borderColor: isDark ? 'rgba(212,175,55,0.3)' : 'rgba(0,98,51,0.2)'
                }}>
                  <div className="text-center space-y-4">
                    <h3 className="text-lg font-bold font-tajawal" style={{ color: isDark ? '#e2e8f0' : '#1f2937' }}>
                      {lang === 'ar' ? 'اختيارك الثابت' : 'Your Fixed Selection'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl border" style={{ 
                        backgroundColor: isDark ? 'rgba(3,23,13,0.8)' : '#ffffff', 
                        borderColor: isDark ? 'rgba(212,175,55,0.3)' : 'rgba(0,98,51,0.2)'
                      }}>
                        <p className="text-xs font-semibold font-tajawal mb-1" style={{ color: isDark ? '#94a3b8' : '#6b7280' }}>
                          {lang === 'ar' ? 'رقم القائمة' : 'List Number'}
                        </p>
                        <p className="text-2xl font-black" style={{ color: isDark ? '#D4AF37' : '#006233' }}>
                          {listNum}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl border" style={{ 
                        backgroundColor: isDark ? 'rgba(3,23,13,0.8)' : '#ffffff', 
                        borderColor: isDark ? 'rgba(210,16,52,0.3)' : 'rgba(210,16,52,0.2)'
                      }}>
                        <p className="text-xs font-semibold font-tajawal mb-1" style={{ color: isDark ? '#94a3b8' : '#6b7280' }}>
                          {lang === 'ar' ? 'رقم المرشح' : 'Candidate Number'}
                        </p>
                        <p className="text-2xl font-black" style={{ color: isDark ? '#ef4444' : '#d21034' }}>
                          {candidateNum}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-tajawal" style={{ color: isDark ? '#e2e8f0' : '#374151' }}>
                      {lang === 'ar' ? candidateName : candidateNameEn}
                    </p>
                  </div>
                </div>

                {/* Error Banner */}
                {errorMessage && (
                  <div className="flex items-center gap-3 p-4 rounded-2xl" style={{ 
                    backgroundColor: isDark ? 'rgba(248,113,113,0.08)' : '#fef2f2', 
                    borderColor: isDark ? 'rgba(248,113,113,0.3)' : '#fecaca', 
                    borderWidth: 1, 
                    color: isDark ? '#fecaca' : '#b91c1c'
                  }}>
                    <Shield className="h-5 w-5 flex-shrink-0" />
                    <span className="text-sm font-semibold font-tajawal">{errorMessage}</span>
                  </div>
                )}

                {/* Submit Action Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full text-white font-bold text-lg py-4 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: 'linear-gradient(135deg, #006233 0%, #004d28 100%)',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                      <span className="font-tajawal">{text.voting.votingProgress}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5 text-algerian-gold" />
                      <span className="font-tajawal">{text.voting.buttonVote}</span>
                    </>
                  )}
                </motion.button>

              </motion.form>
            ) : (
              // Success Screen Component
              <motion.div
                key="voting-success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-6 sm:p-12 text-center space-y-5 flex flex-col items-center overflow-y-auto flex-1"
              >
                {/* Circular Success Badge */}
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }} 
                  animate={{ scale: 1, opacity: 1 }} 
                  transition={{ type: 'spring', bounce: 0.4, delay: 0.1 }}
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-2"
                  style={{ 
                    backgroundColor: 'rgba(0,98,51,0.1)', 
                    borderColor: '#006233', 
                    borderWidth: 2 
                  }}
                >
                  <CheckCircle className="h-10 w-10" style={{ color: '#006233' }} />
                </motion.div>

                {/* Candidate Badge */}
                <div className="flex gap-2 items-center justify-center">
                  <span className="font-extrabold px-3 py-1 rounded-xl text-xs" style={{ backgroundColor: '#006233', color: 'white' }}>
                    {text.nav.listNum}
                  </span>
                  <span className="font-extrabold px-3 py-1 rounded-xl text-xs" style={{ backgroundColor: '#d21034', color: 'white' }}>
                    {text.nav.candidateNum}
                  </span>
                </div>

                {/* Slogan details */}
                <h3 className="text-2xl sm:text-3xl font-black font-arabic" style={{ color: isDark ? '#e2e8f0' : '#111827' }}>
                  {text.voting.successTitle}
                </h3>
                
                <p className="text-sm sm:text-base leading-relaxed max-w-md font-tajawal" style={{ color: isDark ? '#94a3b8' : '#6b7280' }}>
                  {text.voting.successMessage}
                </p>

                <div className="p-4 rounded-2xl max-w-md w-full text-xs text-center leading-relaxed" style={{ 
                  backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#f3f4f6', 
                  borderColor: isDark ? 'rgba(255,255,255,0.06)' : '#e5e7eb', 
                  borderWidth: 1, 
                  color: isDark ? '#64748b' : '#6b7280'
                }}>
                  {text.voting.successSub}
                </div>

                {/* Reset button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={resetForm}
                  className="mt-4 px-8 py-3 text-white rounded-xl text-sm font-bold shadow-lg transition-all"
                  style={{
                    backgroundColor: isDark ? '#334155' : '#1f2937'
                  }}
                >
                  {lang === 'ar' ? 'التصويت مجدداً' : 'Vote Again'}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>

      </div>
    </div>
  );
}
