export default function StarRating({ rating, size = 'sm' }) {
  const sizeClass = size === 'sm' ? 'text-xs' : 'text-sm';
  return (
    <div className={`flex items-center gap-0.5 ${sizeClass}`}>
      {[1, 2, 3, 4, 5].map(s => (
        <span key={s} className={s <= Math.round(rating) ? 'text-[#4F46E5]' : 'text-slate-200'}>★</span>
      ))}
    </div>
  );
}
