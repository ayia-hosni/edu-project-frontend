import { useApp } from '../context/AppContext';

export default function MyCoursesPage() {
  const { myCourses, navigate, viewCourseDetails, courses } = useApp();

  return (
    <section className="py-12 bg-[#F9FAFB] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-black text-[#1F2937]">مقرراتي</h1>
          <p className="text-slate-400 text-sm mt-2">تابع تقدّمك وأكمل رحلتك التعليمية</p>
        </div>

        {myCourses.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[2rem] border border-slate-100">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-lg font-black text-slate-600 mb-2">لم تسجّل في أي مقرر بعد</h3>
            <p className="text-slate-400 text-sm mb-6">ابدأ رحلتك التعليمية الآن</p>
            <button onClick={() => navigate('courses')} className="bg-[#4F46E5] text-white font-black text-sm px-8 py-3 rounded-full hover:bg-[#4338CA] transition-all">تصفح الدورات</button>
          </div>
        ) : (
          <div className="space-y-4">
            {courses.filter(c => myCourses.includes(c.id)).map(course => {
              const completedLessons = course.curriculum.filter(l => l.completed).length;
              const progress = Math.round((completedLessons / course.curriculum.length) * 100);
              return (
                <div key={course.id} className="bg-white rounded-[1.5rem] border border-slate-100 shadow-sm p-5 card-hover">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="w-full sm:w-36 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={course.thumbnail} className="w-full h-full object-cover" alt={course.title} />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] bg-[#F9FAFB] text-[#F5C754] font-bold px-2 py-0.5 rounded-md inline-block mb-1">{course.category}</span>
                          <h3 className="font-black text-slate-800 text-sm leading-snug">{course.title}</h3>
                          <p className="text-xs text-slate-400 font-medium mt-0.5">{course.instructorName}</p>
                        </div>
                        <button onClick={() => viewCourseDetails(course.id)} className="bg-[#F5C754] text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-[#EAB308] transition-colors flex-shrink-0 mr-2">
                          متابعة
                        </button>
                      </div>
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-slate-500 font-bold mb-1.5">
                          <span>التقدم</span>
                          <span className="text-[#F5C754]">{progress}%</span>
                        </div>
                        <div className="bg-slate-100 rounded-full h-1.5">
                          <div className="progress-bar" style={{ width: `${progress}%` }} />
                        </div>
                        <p className="text-[10px] text-slate-400 font-medium mt-1.5">{completedLessons} من {course.curriculum.length} دروس مكتملة</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
