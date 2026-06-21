import { useApp } from '../context/AppContext';

const NAV_LINKS = [
  { label: 'الرئيسية', page: 'home' },
  { label: 'المقررات', page: 'courses' },
  { label: 'مقرراتي', page: 'my-courses' },
  { label: 'الأسعار', page: 'pricing' },
];

export default function Navbar() {
  const { currentPage, navigate, isLoggedIn, handleLogout, userProfile, mobileMenuOpen, setMobileMenuOpen, setAuthTab } = useApp();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">

          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => navigate('home')}>
            <div className="w-10 h-10 bg-[#4F46E5] rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-white text-lg font-black">أ</span>
            </div>
            <div>
              <div className="text-[#1F2937] text-lg font-black leading-none">أكاديمية</div>
              <div className="text-[#F5C754] text-[10px] font-bold leading-none">للتعليم عن بعد</div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(item => (
              <button
                key={item.page}
                onClick={() => navigate(item.page)}
                className={`nav-pill px-4 py-2 rounded-full text-sm font-bold transition-all ${currentPage === item.page ? 'bg-[#4F46E5]/10 text-[#4F46E5]' : 'text-slate-500 hover:text-[#4F46E5] hover:bg-slate-50'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 bg-[#F9FAFB] rounded-full px-4 py-2">
                  <div className="w-7 h-7 bg-[#4F46E5] rounded-full flex items-center justify-center text-white text-xs font-black">
                    {userProfile?.name?.charAt(0) ?? 'م'}
                  </div>
                  <span className="text-xs font-bold text-slate-700">{userProfile?.name ?? ''}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-slate-400 hover:text-red-500 font-bold text-xs px-3 py-2 rounded-full hover:bg-red-50 transition-all"
                >
                  خروج
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => { setAuthTab('login'); navigate('auth'); }} className="text-xs font-black text-[#4F46E5] border-2 border-[#4F46E5] hover:bg-[#4F46E5] hover:text-white px-5 py-2 rounded-full transition-all">دخول</button>
                <button onClick={() => { setAuthTab('register'); navigate('auth'); }} className="bg-[#4F46E5] text-white text-xs font-black px-5 py-2.5 rounded-full hover:bg-[#4338CA] transition-all shadow-md">تسجيل جديد</button>
              </div>
            )}

            <button className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <div className={`w-5 h-0.5 bg-slate-600 mb-1 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <div className={`w-5 h-0.5 bg-slate-600 mb-1 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <div className={`w-5 h-0.5 bg-slate-600 transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-1">
          {NAV_LINKS.map(item => (
            <button
              key={item.page}
              onClick={() => navigate(item.page)}
              className={`w-full text-right px-4 py-3 rounded-xl text-sm font-bold transition-all ${currentPage === item.page ? 'bg-[#4F46E5]/10 text-[#4F46E5]' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
