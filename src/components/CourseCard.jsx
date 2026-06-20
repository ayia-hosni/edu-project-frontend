import StarRating from './StarRating';

export default function CourseCard({ course, onView, onWishlist, isWishlisted, isOwned, onBuy }) {
  return (
    <div
      onClick={() => onView(course.id)}
      className="bg-white rounded-[2rem] overflow-hidden shadow-lg card-hover cursor-pointer border-0 flex flex-col group hover:shadow-2xl"
    >
      <div className="relative h-44 overflow-hidden border-b-2 border-slate-50">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className={`absolute top-3 right-3 text-[10px] font-black px-3 py-1 rounded-full shadow-sm ${course.badgeColor}`}>
          {course.badge}
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onWishlist(course.id, e); }}
          className={`absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all shadow-sm ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-slate-400 hover:text-red-400'}`}
        >
          {isWishlisted ? '♥' : '♡'}
        </button>
        {isOwned && (
          <div className="absolute bottom-3 left-3 bg-[#F5C754] text-white text-[9px] font-black px-2 py-1 rounded-full">
            مسجّل ✓
          </div>
        )}
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <div className="mb-3">
          <span className="text-[10px] bg-[#F9FAFB] text-[#F5C754] px-2 py-0.5 rounded-md font-bold inline-block mb-2">{course.category}</span>
          <h3 className="text-sm font-black text-slate-800 leading-snug group-hover:text-[#4F46E5] transition-colors line-clamp-2">{course.title}</h3>
          <p className="text-xs text-slate-400 mt-1 font-medium">{course.instructorName}</p>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={course.rating} />
          <span className="text-xs font-bold text-slate-600">{course.rating}</span>
          <span className="text-[10px] text-slate-400">({course.reviewsCount})</span>
        </div>

        <div className="flex items-center gap-3 text-[10px] text-slate-400 font-medium mb-4">
          <span>🕐 {course.duration}</span>
          <span>📖 {course.lessonsCount} دروس</span>
          <span>👥 {course.studentsCount.toLocaleString()}</span>
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            {course.price === 0 ? (
              <span className="text-lg font-black text-green-600">مجاني 🎬</span>
            ) : (
              <>
                <span className="text-lg font-black text-[#4F46E5]">{course.price} ر.س</span>
                <span className="text-xs text-slate-300 line-through">{course.oldPrice}</span>
              </>
            )}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onBuy(course.id, e); }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${course.price === 0 ? 'bg-red-50 text-red-500 group-hover:bg-red-500 group-hover:text-white' : 'bg-[#F9FAFB] text-[#4F46E5] group-hover:bg-[#4F46E5] group-hover:text-white'}`}
          >
            {isOwned ? 'تعلّم الآن' : course.price === 0 ? 'شاهد مجاناً' : 'اشترك'}
          </button>
        </div>
      </div>
    </div>
  );
}
