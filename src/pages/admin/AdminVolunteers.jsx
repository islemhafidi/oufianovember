import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Heart, RefreshCw, Search, Calendar,
  Users, Info, Lock, Phone, Mail, User
} from 'lucide-react';
import { supabase } from '../../utils/supabaseClient';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleString('ar-DZ', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function AdminVolunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [search, setSearch]         = useState('');
  const [refreshes, setRefreshes]   = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error: err } = await supabase
          .from('volunteers')
          .select('*')
          .order('created_at', { ascending: false });
        if (err) throw err;
        setVolunteers(data || []);
      } catch (err) {
        console.error('AdminVolunteers fetch error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [refreshes]);

  const filtered = volunteers.filter((v) => {
    const term = search.toLowerCase();
    return (
      (v.first_name || '').toLowerCase().includes(term) ||
      (v.last_name  || '').toLowerCase().includes(term) ||
      (v.phone      || '').includes(term) ||
      (v.email      || '').toLowerCase().includes(term)
    );
  });

  return (
    <div className="p-6 lg:p-10 space-y-8 max-w-6xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between flex-wrap gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6 bg-algerian-gold" />
            <span className="text-algerian-gold text-xs font-bold uppercase tracking-widest">للقراءة فقط</span>
          </div>
          <h1 className="text-2xl font-black text-white font-tajawal">سجل المتطوعين</h1>
          <p className="text-slate-500 text-sm mt-1">Volunteers Registry (Read-Only)</p>
        </div>
        <button
          onClick={() => setRefreshes((r) => r + 1)}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2.5 bg-algerian-green/10 hover:bg-algerian-green/20 border border-algerian-green/20 rounded-xl text-algerian-green text-sm font-semibold transition-all disabled:opacity-50 font-tajawal"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          تحديث
        </button>
      </motion.div>

      {/* Read-only notice */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex items-start gap-4 p-5 bg-red-950/20 border border-red-500/15 rounded-2xl"
      >
        <div className="p-2.5 rounded-xl bg-red-500/10 flex-shrink-0">
          <Lock className="h-5 w-5 text-red-400" />
        </div>
        <div>
          <p className="text-red-300 font-bold text-sm font-tajawal mb-1">سجل للقراءة فقط</p>
          <p className="text-slate-400 text-sm font-tajawal leading-relaxed">
            لا يمكن تعديل بيانات المتطوعين من هنا. هذه القائمة تعكس التسجيلات الواردة من نموذج التطوع.
          </p>
        </div>
      </motion.div>

      {/* Search + count */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-[#040e06] border border-algerian-green/10 rounded-2xl p-4"
      >
        <div className="relative flex-1">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600" />
          <input
            type="text"
            placeholder="بحث بالاسم أو الهاتف أو الإيميل..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent border border-white/5 rounded-xl pr-10 pl-4 py-2.5 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-algerian-green/30 transition-all font-tajawal"
            dir="rtl"
          />
        </div>
        <div className="flex items-center gap-2.5 px-4 py-2.5 bg-red-500/8 rounded-xl border border-red-500/15">
          <Heart className="h-4 w-4 text-red-400" />
          <span className="text-white font-bold text-sm font-tajawal">{volunteers.length} متطوع</span>
        </div>
      </motion.div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 p-5 bg-red-950/30 border border-red-500/20 rounded-2xl text-red-400">
          <Info className="h-5 w-5 flex-shrink-0" />
          <div>
            <p className="text-sm font-bold font-tajawal">تعذر تحميل بيانات المتطوعين</p>
            <p className="text-xs text-red-400/70 mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && volunteers.length === 0 && (
        <div className="flex justify-center py-20">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-red-500/20 border-t-red-500 animate-spin" />
            <p className="text-slate-500 text-sm font-tajawal">جاري التحميل...</p>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-24 border border-dashed border-red-500/15 rounded-3xl bg-red-500/3 space-y-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto">
            <Heart className="h-8 w-8 text-red-400/40" />
          </div>
          <div>
            <p className="text-slate-300 text-lg font-bold font-tajawal">
              {search ? 'لا توجد نتائج' : 'لا يوجد متطوعون بعد'}
            </p>
            <p className="text-slate-600 text-sm mt-1 font-tajawal">
              {search ? 'جرّب كلمة بحث أخرى' : 'لم يسجّل أي متطوع حتى الآن'}
            </p>
          </div>
        </motion.div>
      )}

      {/* Table */}
      {!error && filtered.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl border border-algerian-green/10 bg-[#040e06] overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm" dir="rtl">
              <thead>
                <tr className="border-b border-white/5 bg-red-500/5">
                  <th className="px-6 py-4 text-slate-500 font-bold text-xs uppercase tracking-widest text-right font-tajawal">#</th>
                  <th className="px-6 py-4 text-slate-500 font-bold text-xs uppercase tracking-widest text-right font-tajawal">الاسم الكامل</th>
                  <th className="px-6 py-4 text-slate-500 font-bold text-xs uppercase tracking-widest text-right font-tajawal">الهاتف</th>
                  <th className="px-6 py-4 text-slate-500 font-bold text-xs uppercase tracking-widest text-right font-tajawal">البريد الإلكتروني</th>
                  <th className="px-6 py-4 text-slate-500 font-bold text-xs uppercase tracking-widest text-right font-tajawal">تاريخ التسجيل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/3">
                {filtered.map((vol, i) => (
                  <motion.tr
                    key={vol.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.03, 0.5) }}
                    className="hover:bg-red-500/4 transition-colors group"
                  >
                    {/* Row number */}
                    <td className="px-6 py-4 text-slate-600 text-xs font-mono">{i + 1}</td>

                    {/* Full name */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
                          <User className="h-4 w-4 text-red-400" />
                        </div>
                        <div>
                          <p className="text-white font-bold font-tajawal group-hover:text-algerian-gold transition-colors">
                            {vol.first_name} {vol.last_name}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Phone */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-slate-300">
                        <Phone className="h-3.5 w-3.5 text-slate-600 flex-shrink-0" />
                        <span className="font-mono text-sm">{vol.phone}</span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4">
                      {vol.email ? (
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Mail className="h-3.5 w-3.5 text-slate-600 flex-shrink-0" />
                          <span className="text-sm">{vol.email}</span>
                        </div>
                      ) : (
                        <span className="text-slate-700 text-xs font-tajawal">—</span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-start gap-1.5 text-xs text-slate-500">
                        <Calendar className="h-3.5 w-3.5" />
                        <span className="font-tajawal">{formatDate(vol.created_at)}</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
}
