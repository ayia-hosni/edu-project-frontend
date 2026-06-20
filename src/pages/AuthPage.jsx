import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AuthPage() {
  const { authTab, setAuthTab, handleLogin, handleRegister, navigate, showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (authTab === 'register') {
        await handleRegister(name, email, password);
      } else {
        await handleLogin(email, password);
      }
      navigate('home');
      showToast('مرحباً! تم الدخول بنجاح 👋');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 bg-[#F9FAFB] min-h-screen flex items-center">
      <div className="max-w-md mx-auto px-4 w-full">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#4F46E5] rounded-2xl flex items-center justify-center mx-auto shadow-xl mb-4">
            <span className="text-white text-2xl font-black">أ</span>
          </div>
          <h2 className="text-2xl font-black text-[#1F2937]">{authTab === 'login' ? 'أهلاً بك مجدداً' : 'انضم إلينا اليوم'}</h2>
          <p className="text-slate-400 text-xs mt-1 font-medium">{authTab === 'login' ? 'سجّل دخولك للوصول لمقرراتك' : 'أنشئ حسابك مجاناً وابدأ التعلم'}</p>
        </div>

        <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100">
          <div className="flex bg-slate-100 rounded-2xl p-1 mb-6">
            <button onClick={() => { setAuthTab('login'); setError(''); }} className={`flex-1 py-2.5 rounded-xl text-xs font-black transition-all ${authTab === 'login' ? 'bg-white shadow-sm text-[#1F2937]' : 'text-slate-400'}`}>تسجيل الدخول</button>
            <button onClick={() => { setAuthTab('register'); setError(''); }} className={`flex-1 py-2.5 rounded-xl text-xs font-black transition-all ${authTab === 'register' ? 'bg-white shadow-sm text-[#1F2937]' : 'text-slate-400'}`}>حساب جديد</button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-xs font-bold px-4 py-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-right">
            {authTab === 'register' && (
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5">الاسم الكامل</label>
                <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#4F46E5] focus:bg-white transition-all" />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5">البريد الإلكتروني</label>
              <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#4F46E5] focus:bg-white transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5">كلمة المرور</label>
              <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#4F46E5] focus:bg-white transition-all" />
            </div>
            <button type="submit" disabled={submitting} className="w-full bg-[#F5C754] text-[#1F2937] font-black text-sm py-4 rounded-full hover:bg-[#EAB308] hover:shadow-lg transition-all mt-2 disabled:opacity-60">
              {submitting ? '...' : (authTab === 'login' ? 'دخول ←' : 'إنشاء الحساب ←')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
