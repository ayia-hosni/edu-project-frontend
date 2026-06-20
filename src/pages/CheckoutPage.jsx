import { useApp } from '../context/AppContext';
import { api } from '../api/api';

export default function CheckoutPage() {
  const { cartCourse, discountedPrice, isPaymentSuccess, setIsPaymentSuccess,
    couponCode, setCouponCode, appliedDiscount, setAppliedDiscount,
    cartCourseId, setMyCourses, navigate, showToast } = useApp();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cartCourseId) setMyCourses(prev => [...prev, cartCourseId]);
    setIsPaymentSuccess(true);
    showToast('تم الدفع بنجاح! 🎉');
  };

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    try {
      const res = await api.validateCoupon(couponCode);
      setAppliedDiscount(res.discount_percent);
      showToast(`تم تطبيق خصم ${res.discount_percent}%!`);
    } catch (err) {
      showToast(err.message || 'الكود غير صحيح', 'error');
    }
  };

  return (
    <section className="py-12 bg-[#F9FAFB] min-h-screen">
      <div className="max-w-lg mx-auto px-4">
        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
          <div className="bg-gradient-to-r from-[#F5C754] to-[#EAB308] p-6 text-white text-center">
            <div className="text-3xl mb-2">💳</div>
            <h2 className="text-xl font-black">إتمام الدفع</h2>
            {cartCourse && <p className="text-xs text-white/80 mt-1 font-medium">{cartCourse.title}</p>}
          </div>

          <div className="p-8">
            {isPaymentSuccess ? (
              <div className="text-center space-y-4 py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto text-4xl">🎉</div>
                <h3 className="text-xl font-black text-[#1F2937]">تم الاشتراك بنجاح!</h3>
                <p className="text-slate-400 text-sm">يمكنك الآن بدء تعلّمك فوراً</p>
                <div className="flex flex-col gap-3">
                  <button onClick={() => navigate('my-courses')} className="bg-[#F5C754] text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-[#EAB308] transition-all">
                    انتقل لمقرراتي
                  </button>
                  <button onClick={() => navigate('home')} className="text-slate-400 text-sm font-bold hover:text-[#4F46E5]">
                    العودة للرئيسية
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-right">
                {cartCourse && (
                  <div className="bg-[#F9FAFB] rounded-2xl p-4 flex items-center gap-3">
                    <img src={cartCourse.thumbnail} className="w-14 h-14 rounded-xl object-cover" alt={cartCourse.title} />
                    <div>
                      <p className="text-xs font-black text-slate-700 line-clamp-1">{cartCourse.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{cartCourse.instructorName}</p>
                      <p className="text-sm font-black text-[#4F46E5] mt-1">{discountedPrice} ر.س</p>
                    </div>
                  </div>
                )}

                {[
                  { label: 'الاسم على البطاقة', type: 'text', placeholder: 'سلمان العتيبي' },
                  { label: 'رقم البطاقة', type: 'text', placeholder: '**** **** **** ****', maxLength: 19 },
                ].map(field => (
                  <div key={field.label}>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5">{field.label}</label>
                    <input required type={field.type} placeholder={field.placeholder} maxLength={field.maxLength}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#4F46E5] focus:bg-white transition-all" />
                  </div>
                ))}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5">تاريخ الانتهاء</label>
                    <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#4F46E5] focus:bg-white transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5">CVV</label>
                    <input required type="text" placeholder="***" maxLength={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#4F46E5] focus:bg-white transition-all" />
                  </div>
                </div>

                <div className="flex gap-2">
                  <input type="text" placeholder="كود الخصم (جرّب: SAVE20)" value={couponCode} onChange={e => setCouponCode(e.target.value)}
                    className="flex-grow px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#4F46E5] transition-all" />
                  <button type="button" onClick={applyCoupon} className="bg-[#6366F1] text-white px-4 py-3 rounded-xl text-xs font-bold hover:opacity-90 flex-shrink-0">تطبيق</button>
                </div>

                {appliedDiscount > 0 && (
                  <div className="flex justify-between items-center text-xs font-bold p-3 bg-green-50 rounded-xl border border-green-200 text-green-700">
                    <span>خصم {appliedDiscount}% مطبّق ✓</span>
                    <span>السعر: {discountedPrice} ر.س</span>
                  </div>
                )}

                <button type="submit" className="w-full bg-[#4F46E5] text-white font-black text-sm py-4 rounded-full hover:bg-[#4338CA] hover:shadow-xl transition-all">
                  تأكيد الدفع - {discountedPrice} ر.س
                </button>
                <p className="text-center text-[10px] text-slate-400 font-medium">🔒 دفع آمن ومشفّر · ضمان استرداد خلال 7 أيام</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
