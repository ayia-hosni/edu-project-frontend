import { useApp } from '../context/AppContext';
import CourseCard from '../components/CourseCard';

export default function CoursesPage() {
  const { searchQuery, setSearchQuery, categoryFilter, setCategoryFilter, priceFilter, setPriceFilter,
    filteredCourses, viewCourseDetails, toggleWishlist, wishlist, myCourses, handleBuyNow, categories } = useApp();

  return (
    <section className="bg-[#F9FAFB] min-h-screen pb-20">
      <div className="bg-[#1F2937] py-16 lg:py-20 relative overflow-hidden mb-12">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/20 to-[#F5C754]/20" />
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#4F46E5]/40 rounded-full blur-3xl" />
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-[#F5C754]/40 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 text-[#F5C754] text-xs font-bold mb-6 border border-white/20 backdrop-blur-md">أكثر من 60 دورة معتمدة</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">استكشف جميع المقررات</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto font-medium">طوّر مهاراتك مع نخبة من الخبراء واكتسب المعرفة التي تحتاجها للنجاح.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Filters Sidebar */}
          <div className="lg:w-1/4 flex-shrink-0 space-y-6">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 sticky top-24">
              <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                <h3 className="text-lg font-black text-slate-800">تصفية النتائج</h3>
                <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full font-bold">{filteredCourses.length}</span>
              </div>

              <div className="mb-6">
                <label className="text-xs font-bold text-slate-500 mb-2 block">ابحث عن دورة</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="ابحث هنا..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:border-[#4F46E5] transition-colors font-medium text-slate-700"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-xs font-bold text-slate-500 mb-3 block">التخصصات</label>
                <div className="space-y-2">
                  <button onClick={() => setCategoryFilter('all')} className={`w-full text-right px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-between ${categoryFilter === 'all' ? 'bg-[#4F46E5]/10 text-[#4F46E5]' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
                    <span>جميع التخصصات</span>
                    {categoryFilter === 'all' && <span>✓</span>}
                  </button>
                  {categories.map(cat => (
                    <button key={cat.key} onClick={() => setCategoryFilter(cat.key)} className={`w-full text-right px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-between ${categoryFilter === cat.key ? 'bg-[#4F46E5]/10 text-[#4F46E5]' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
                      <span className="flex items-center gap-2"><span>{cat.icon}</span><span>{cat.name}</span></span>
                      {categoryFilter === cat.key && <span>✓</span>}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 mb-3 block">نوع الدورة</label>
                <div className="flex bg-slate-50 rounded-xl p-1">
                  {[['all', 'الكل'], ['paid', 'مدفوعة'], ['free', 'مجانية']].map(([val, label]) => (
                    <button key={val} onClick={() => setPriceFilter(val)} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${priceFilter === val ? 'bg-white shadow-sm text-[#4F46E5]' : 'text-slate-500 hover:text-slate-700'}`}>{label}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="lg:w-3/4 flex-grow">
            {filteredCourses.length === 0 ? (
              <div className="bg-white rounded-[2rem] text-center py-24 shadow-sm border border-slate-100 h-full flex flex-col justify-center">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">🔍</div>
                <h3 className="text-xl font-black text-slate-800 mb-2">عذراً، لا توجد نتائج</h3>
                <p className="text-slate-500 text-sm mb-6 max-w-sm mx-auto">لم نعثر على دورات تطابق معايير البحث. جرب تغيير كلمات البحث أو إزالة التصفية.</p>
                <button onClick={() => { setSearchQuery(''); setCategoryFilter('all'); setPriceFilter('all'); }} className="bg-[#4F46E5] text-white font-bold text-sm px-6 py-3 rounded-full hover:bg-[#4338CA] transition-all inline-block mx-auto">
                  مسح جميع التصفية
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map(course => (
                  <CourseCard key={course.id} course={course} onView={viewCourseDetails} onWishlist={toggleWishlist}
                    isWishlisted={wishlist.includes(course.id)} isOwned={myCourses.includes(course.id)} onBuy={handleBuyNow} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
