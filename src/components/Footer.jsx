import { useApp } from '../context/AppContext';
import { NAV_LINKS } from '../data/data';

export default function Footer() {
  const { navigate } = useApp();
  return (
    <footer className="bg-[#1F2937] text-white pt-16 pb-8 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-slate-700/50 pb-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#4F46E5] rounded-2xl flex items-center justify-center shadow-md">
                <span className="text-white text-lg font-black">أ</span>
              </div>
              <div>
                <div className="text-white text-lg font-black leading-none">أكاديمية</div>
                <div className="text-[#F5C754] text-[10px] font-bold leading-none">للتعليم عن بعد</div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              منصتك الموثوقة للتعليم عن بعد. نقدم أفضل الدورات بأحدث الطرق التعليمية التفاعلية لطلاب المملكة.
            </p>
            <div className="flex gap-3">
              {['تويتر', 'انستغرام', 'يوتيوب'].map(s => (
                <button key={s} className="text-xs font-bold text-slate-400 hover:text-[#4F46E5] border border-slate-700 hover:border-[#4F46E5] px-3 py-1.5 rounded-full transition-all">{s}</button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-black text-white">روابط سريعة</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map(item => (
                <li key={item.page}>
                  <button onClick={() => navigate(item.page)} className="text-sm text-slate-400 hover:text-[#4F46E5] transition-colors font-medium">{item.label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-black text-white">تواصل معنا</h4>
            <div className="space-y-2">
              <p className="text-sm text-slate-400 font-medium">support@academy.com</p>
              <p className="text-sm text-[#4F46E5] font-black">+966 92000 1234</p>
              <p className="text-xs text-slate-500 font-medium">السبت - الخميس: 9ص - 10م</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4 text-xs text-slate-500">
          <p>© ٢٠٢٦ منصة أكاديمية للتعليم عن بعد. جميع الحقوق محفوظة.</p>
          <div className="flex gap-4">
            <button className="hover:text-[#4F46E5] transition-colors">سياسة الخصوصية</button>
            <button className="hover:text-[#4F46E5] transition-colors">الشروط والأحكام</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
