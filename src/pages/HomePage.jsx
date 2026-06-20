import { useApp } from '../context/AppContext';
import CourseCard from '../components/CourseCard';
import StarRating from '../components/StarRating';

const STATS = [
  { label: 'طالب نشط', value: '25,000+', textColor: 'text-blue-600', bgColor: 'bg-blue-100',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg> },
  { label: 'دورة متخصصة', value: '64', textColor: 'text-orange-600', bgColor: 'bg-orange-100',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg> },
  { label: 'مدرس خبير', value: '18', textColor: 'text-purple-600', bgColor: 'bg-purple-100',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> },
  { label: 'معدل الرضا', value: '98%', textColor: 'text-green-600', bgColor: 'bg-green-100',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
];

const AVATAR_COLORS = ['F5B841', '51B8B3', '8B5CF6', 'E0A02E', '3A9E99'];

export default function HomePage() {
  const { navigate, viewCourseDetails, toggleWishlist, wishlist, myCourses, handleBuyNow, setCategoryFilter,
    courses, categories, instructors, testimonials } = useApp();

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden py-24 lg:py-36 bg-white flex flex-col items-center text-center">
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[600px] h-[600px] bg-[#4F46E5]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[500px] h-[500px] bg-[#F5C754]/10 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-8 flex flex-col items-center">
            <div className="inline-flex items-center gap-3 bg-white border border-slate-100 shadow-sm text-slate-700 text-xs font-bold px-5 py-2.5 rounded-full">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4F46E5] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4F46E5]" />
              </span>
              المنصة التعليمية الأولى بالمملكة
            </div>

            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.15] tracking-tight">
              تعلّم بثقة،<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#4F46E5] to-[#6366F1]">تفوّق</span> بجدارة.
            </h1>

            <p className="text-lg text-slate-500 leading-relaxed font-medium max-w-2xl">
              منصة تعليمية متكاملة تساعد الطلاب على استيعاب المناهج المعقدة بطرق حديثة ومبسطة.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => navigate('courses')}
                className="bg-[#4F46E5] hover:bg-[#4338CA] text-white font-black text-sm px-8 py-4 rounded-full transition-all shadow-[0_8px_30px_rgb(79,70,229,0.3)] hover:shadow-[0_8px_30px_rgb(79,70,229,0.5)] hover:-translate-y-1 flex items-center gap-3"
              >
                <span>ابدأ التعلم مجاناً</span><span>←</span>
              </button>
              <button className="bg-white border-2 border-slate-100 text-slate-700 font-extrabold text-sm px-8 py-4 rounded-full hover:border-slate-200 hover:bg-slate-50 transition-all flex items-center gap-3">
                <span className="w-6 h-6 bg-slate-100 text-slate-700 rounded-full flex items-center justify-center text-[10px]">▶</span>
                <span>كيف تعمل المنصة؟</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 mt-8 border-t border-slate-100 max-w-max mx-auto">
              <div className="flex -space-x-3 space-x-reverse">
                {AVATAR_COLORS.map((c, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" style={{ background: `#${c}` }} />
                ))}
              </div>
              <div className="text-center sm:text-right">
                <div className="flex items-center justify-center sm:justify-start gap-1 mb-0.5">
                  <StarRating rating={5} size="sm" />
                  <span className="text-xs font-bold text-slate-700">4.9/5</span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">من قبل 25,000+ طالب سعيد</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 text-center">
            {STATS.map((stat, i) => (
              <div key={i} className="flex flex-col items-center p-6 rounded-[2rem] hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className={`w-16 h-16 mb-4 rounded-full flex items-center justify-center text-3xl shadow-sm ${stat.bgColor} ${stat.textColor}`}>
                  {stat.icon}
                </div>
                <div className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500 font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-24 bg-[#F9FAFB] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <span className="inline-block py-1 px-3 rounded-full bg-[#4F46E5]/10 text-[#4F46E5] text-xs font-bold mb-3">استكشف</span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#1F2937]">تصفح حسب التخصص</h2>
              <p className="text-slate-500 mt-2 font-medium">اختر المجال الذي تود دراسته وابدأ رحلة التفوق</p>
            </div>
            <button onClick={() => navigate('courses')} className="flex items-center gap-2 text-[#4F46E5] font-black text-sm hover:gap-3 transition-all bg-white border border-slate-200 px-5 py-2.5 rounded-full shadow-sm hover:shadow-md">
              <span>عرض الكل</span><span>←</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                onClick={() => { setCategoryFilter(cat.key); navigate('courses'); }}
                className="group bg-white p-6 rounded-[2rem] text-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-slate-100 hover:border-[#4F46E5]/20 flex flex-col items-center"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 transition-transform duration-300 group-hover:scale-110 shadow-sm ${cat.bg}`}>
                  {cat.icon}
                </div>
                <h3 className="text-sm font-black text-slate-800 mb-1">{cat.name}</h3>
                <p className="text-xs text-slate-400 font-bold bg-slate-50 px-3 py-1 rounded-full">{cat.count} دورة</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section className="py-16 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#4F46E5] text-xs font-black uppercase tracking-widest mb-2">الأكثر شعبية</p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937]">الدورات الأكثر طلباً</h2>
            <p className="text-slate-400 text-sm mt-2">انضم لآلاف الطلاب في مقرراتنا المتميزة</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} onView={viewCourseDetails} onWishlist={toggleWishlist}
                isWishlisted={wishlist.includes(course.id)} isOwned={myCourses.includes(course.id)} onBuy={handleBuyNow} />
            ))}
          </div>
          <div className="text-center mt-12">
            <button onClick={() => navigate('courses')} className="bg-[#F5C754] text-[#1F2937] shadow-lg font-black text-sm px-10 py-4 rounded-full hover:bg-[#EAB308] transition-all hover:shadow-xl">
              عرض جميع الدورات ←
            </button>
          </div>
        </div>
      </section>

      {/* INSTRUCTORS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#F5C754] text-xs font-black uppercase tracking-widest mb-2">تعرّف عليهم</p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937]">نخبة من المدرسين الخبراء</h2>
            <p className="text-slate-400 text-sm mt-2">تعلّم من أفضل الأكاديميين والمتخصصين</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {instructors.map(inst => (
              <div key={inst.id} className="bg-[#F9FAFB] rounded-[2rem] p-6 text-center card-hover border border-slate-100 group">
                <div className="relative inline-block mb-4">
                  <img src={inst.photo} alt={inst.name} className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg group-hover:scale-105 transition-transform" />
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#4F46E5] rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-[8px] font-black">★</span>
                  </div>
                </div>
                <h3 className="font-black text-slate-800 text-sm">{inst.name}</h3>
                <p className="text-xs text-[#F5C754] font-bold mt-1 mb-3 leading-snug">{inst.role}</p>
                <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">{inst.bio}</p>
                <div className="flex items-center justify-center gap-4 text-xs text-slate-400 font-bold border-t border-slate-200 pt-4">
                  <div className="text-center"><div className="text-[#4F46E5] font-black">{inst.students}</div><div>طالب</div></div>
                  <div className="w-px h-8 bg-slate-200" />
                  <div className="text-center"><div className="text-[#4F46E5] font-black">{inst.courses}</div><div>دورات</div></div>
                  <div className="w-px h-8 bg-slate-200" />
                  <div className="text-center"><div className="text-[#4F46E5] font-black">{inst.rating}</div><div>تقييم</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="flex justify-center items-center gap-2 mb-4">
              <div className="flex -space-x-3 space-x-reverse">
                {AVATAR_COLORS.map((c, i) => (
                  <img key={i} src={`https://placehold.co/100x100/${c}/ffffff?text=ط`} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="طالب" />
                ))}
              </div>
              <div className="bg-[#4F46E5]/10 text-[#4F46E5] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <StarRating rating={5} size="sm" /> 4.9/5
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1F2937] tracking-tight">انضم لآلاف المتعلمين</h2>
            <p className="text-slate-500 mt-4 font-medium text-lg max-w-2xl mx-auto">اكتشف كيف ساعدت منصتنا الآلاف من الطلاب على تحقيق أهدافهم الأكاديمية.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 relative group">
                <div className="absolute top-6 left-6 text-6xl text-slate-100 font-serif leading-none group-hover:text-[#4F46E5]/10 transition-colors">"</div>
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <img src={t.avatar} className="w-14 h-14 rounded-full shadow-md object-cover" alt={t.name} />
                  <div>
                    <div className="font-black text-slate-800 text-sm">{t.name}</div>
                    <div className="text-xs text-[#4F46E5] font-bold mt-0.5">{t.role}</div>
                  </div>
                </div>
                <div className="mb-4 relative z-10"><StarRating rating={t.rating} size="sm" /></div>
                <p className="text-slate-600 leading-relaxed font-medium text-sm relative z-10">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[#4F46E5] to-[#4338CA] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="text-[300px] font-black text-white leading-none select-none absolute -right-20 -top-16 opacity-20">أ</div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">ابدأ رحلتك التعليمية اليوم</h2>
          <p className="text-yellow-100 text-sm mb-8 font-medium max-w-lg mx-auto">سجّل الآن مجاناً وانضم لأكثر من 25,000 طالب يتعلمون ويتفوقون معنا</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => navigate('auth')} className="bg-[#F5C754] text-[#1F2937] font-black text-sm px-10 py-4 rounded-full hover:shadow-xl hover:bg-[#EAB308] hover:-translate-y-1 transition-all">
              سجّل مجاناً ←
            </button>
            <button onClick={() => navigate('courses')} className="bg-white/10 border border-white/20 text-white font-black text-sm px-8 py-4 rounded-full hover:bg-white/20 transition-all">
              استكشف الدورات
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
