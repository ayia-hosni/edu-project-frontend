import { useApp } from '../context/AppContext';
import StarRating from '../components/StarRating';

export default function CourseDetailsPage() {
  const { selectedCourse, myCourses, wishlist, currentPlaylistId, currentVideoIndex,
    setCurrentPlaylistId, setCurrentVideoIndex, handleBuyNow, toggleWishlist, navigate, instructors } = useApp();

  if (!selectedCourse) return null;
  const instructor = instructors?.find(i => i.id === selectedCourse.instructorId);

  return (
    <section className="py-12 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('courses')} className="text-slate-400 hover:text-[#4F46E5] font-bold text-xs mb-8 flex items-center gap-2 group">
          <span className="group-hover:translate-x-1 transition-transform">→</span>
          <span>العودة للمقررات</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <span className={`text-[10px] font-black px-3 py-1 rounded-full mb-3 inline-block ${selectedCourse.badgeColor}`}>{selectedCourse.badge}</span>
              <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] leading-snug mb-3">{selectedCourse.title}</h1>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{selectedCourse.description}</p>
              <div className="flex flex-wrap gap-4 items-center text-xs text-slate-500 font-bold">
                <div className="flex items-center gap-1">
                  <StarRating rating={selectedCourse.rating} />
                  <span className="text-slate-700 font-black">{selectedCourse.rating}</span>
                  <span>({selectedCourse.reviewsCount} تقييم)</span>
                </div>
                <span>👥 {selectedCourse.studentsCount.toLocaleString()} طالب</span>
                <span>🕐 {selectedCourse.duration}</span>
                <span>📖 {selectedCourse.lessonsCount} دروس</span>
              </div>
            </div>

            {instructor && (
              <div className="flex items-center gap-3 p-4 bg-[#F9FAFB] rounded-2xl border border-slate-100">
                <img src={instructor.photo} className="w-12 h-12 rounded-full shadow" alt={instructor.name} />
                <div>
                  <p className="font-black text-sm text-slate-800">{instructor.name}</p>
                  <p className="text-xs text-[#F5C754] font-bold">{instructor.role}</p>
                </div>
              </div>
            )}

            {/* Video */}
            <div className="bg-slate-900 rounded-3xl aspect-video relative overflow-hidden shadow-xl group">
              {currentPlaylistId ? (
                <iframe
                  key={`${currentPlaylistId}-${currentVideoIndex}`}
                  src={`https://www.youtube.com/embed/videoseries?list=${currentPlaylistId}&index=${currentVideoIndex}&rel=0&modestbranding=1&hl=ar`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                />
              ) : (
                <>
                  <img src={selectedCourse.thumbnail} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center z-10 text-[#4F46E5] shadow-2xl group-hover:scale-110 transition-all duration-300">
                      <span className="text-3xl ml-1">▶</span>
                    </button>
                    <p className="text-white text-xs font-bold mt-3 opacity-70">شاهد المقدمة مجاناً</p>
                  </div>
                </>
              )}
            </div>

            {selectedCourse.youtubePlaylistId && (
              <div className="flex items-center justify-between bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">▶️</span>
                  <div>
                    <p className="text-sm font-black text-slate-800">دورة مجانية على يوتيوب</p>
                    <p className="text-xs text-slate-500 font-medium">اضغط على أي درس أدناه لتشغيله مباشرة</p>
                  </div>
                </div>
                <a href={`https://www.youtube.com/playlist?list=${selectedCourse.youtubePlaylistId}`} target="_blank" rel="noopener noreferrer"
                  className="flex-shrink-0 bg-red-500 text-white text-xs font-black px-4 py-2 rounded-full hover:bg-red-600 transition-colors">
                  فتح على يوتيوب ↗
                </a>
              </div>
            )}

            {/* Curriculum */}
            <div>
              <h3 className="text-lg font-black text-[#1F2937] mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-[#4F46E5] rounded-full inline-block" />
                محتوى الدورة
              </h3>
              <div className="space-y-2">
                {selectedCourse.curriculum.map((lesson, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      if (selectedCourse.youtubePlaylistId && lesson.youtubeIndex) {
                        setCurrentPlaylistId(selectedCourse.youtubePlaylistId);
                        setCurrentVideoIndex(lesson.youtubeIndex);
                        window.scrollTo({ top: 450, behavior: 'smooth' });
                      }
                    }}
                    className={`p-4 rounded-2xl flex items-center justify-between border transition-all hover:shadow-sm ${lesson.completed ? 'bg-[#F5C754]/5 border-[#F5C754]/20' : 'bg-[#F9FAFB] border-slate-100'} ${selectedCourse.youtubePlaylistId ? 'cursor-pointer hover:border-red-400/50 hover:bg-red-50/30' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shadow-sm flex-shrink-0 ${lesson.completed ? 'bg-[#F5C754] text-white' : selectedCourse.youtubePlaylistId ? 'bg-red-50 text-red-500' : 'bg-white text-[#F5C754]'}`}>
                        {lesson.completed ? '✓' : '▶'}
                      </div>
                      <span className={`text-sm font-bold ${lesson.completed ? 'text-slate-500 line-through' : 'text-slate-700'}`}>{lesson.title}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 mr-2">
                      {selectedCourse.youtubePlaylistId && (
                        <span className="text-[9px] bg-red-100 text-red-500 font-bold px-1.5 py-0.5 rounded">YT</span>
                      )}
                      <span className="text-xs text-slate-400 font-bold">{lesson.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Assets */}
            {selectedCourse.assets && selectedCourse.assets.length > 0 && (
              <div>
                <h3 className="text-lg font-black text-[#1F2937] mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-[#6366F1] rounded-full inline-block" />
                  الملفات المرفقة
                </h3>
                <div className="space-y-2">
                  {selectedCourse.assets.map((asset, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#4F46E5]/30 transition-colors cursor-pointer group">
                      <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-500 font-black text-xs flex-shrink-0">PDF</div>
                      <div className="flex-grow">
                        <p className="text-xs font-bold text-slate-700 group-hover:text-[#4F46E5] transition-colors">{asset.name}</p>
                        <p className="text-[10px] text-slate-400">{asset.size}</p>
                      </div>
                      <span className="text-[#4F46E5] text-sm opacity-0 group-hover:opacity-100 transition-opacity">↓</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Pricing Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-2xl p-6 sticky top-28 space-y-5">
              <div className="relative">
                <img src={selectedCourse.thumbnail} className="w-full h-36 object-cover rounded-2xl" alt={selectedCourse.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl" />
                <div className="absolute bottom-3 right-3">
                  <span className={`text-[10px] font-black px-2 py-1 rounded-full ${selectedCourse.badgeColor}`}>{selectedCourse.badge}</span>
                </div>
              </div>

              {selectedCourse.price === 0 ? (
                <div className="text-center">
                  <div className="text-4xl font-black text-green-600">مجاني</div>
                  <div className="text-xs text-slate-400 mt-1">متاح مجاناً على يوتيوب 🎬</div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="text-4xl font-black text-[#4F46E5]">{selectedCourse.price} <span className="text-xl">ر.س</span></div>
                  <div className="text-sm text-slate-300 line-through">{selectedCourse.oldPrice} ر.س</div>
                  <div className="text-xs text-green-500 font-black mt-1">
                    وفّر {selectedCourse.oldPrice - selectedCourse.price} ر.س ({Math.round((1 - selectedCourse.price / selectedCourse.oldPrice) * 100)}% خصم)
                  </div>
                </div>
              )}

              <button
                onClick={() => handleBuyNow(selectedCourse.id)}
                className={`w-full font-black text-sm py-4 rounded-full transition-all hover:shadow-xl hover:-translate-y-0.5 ${selectedCourse.price === 0 ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30' : 'bg-[#F5C754] hover:bg-[#EAB308] text-[#1F2937] shadow-lg shadow-[#F5C754]/30'}`}
              >
                {myCourses.includes(selectedCourse.id) ? 'متابعة التعلم ←' : selectedCourse.price === 0 ? 'شاهد مجاناً على يوتيوب ▶' : 'اشترك الآن'}
              </button>

              <button
                onClick={() => toggleWishlist(selectedCourse.id)}
                className={`w-full py-3 rounded-full text-xs font-bold border-2 transition-all ${wishlist.includes(selectedCourse.id) ? 'border-red-300 text-red-500 bg-red-50' : 'border-slate-200 text-slate-500 hover:border-[#4F46E5] hover:text-[#4F46E5]'}`}
              >
                {wishlist.includes(selectedCourse.id) ? '♥ في المفضلة' : '♡ أضف للمفضلة'}
              </button>

              <div className="text-right space-y-2 pt-3 border-t border-slate-100">
                <h4 className="text-xs font-black text-slate-800 mb-3">الدورة تشمل:</h4>
                {[`${selectedCourse.duration} من محتوى الفيديو`, `${selectedCourse.lessonsCount} دروس تفاعلية`, 'ملخصات بصيغة PDF', 'شهادة إتمام معتمدة', 'وصول مدى الحياة'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <span className="w-4 h-4 bg-[#F5C754]/20 text-[#F5C754] rounded-full flex items-center justify-center text-[10px]">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
