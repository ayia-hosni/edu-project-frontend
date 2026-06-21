import { createContext, useContext, useState, useMemo, useEffect, useCallback } from 'react';
import { api, saveToken, clearToken } from '../api/api';
import { INITIAL_COURSES, CATEGORIES, INSTRUCTORS, TESTIMONIALS } from '../data/data';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('auth_token'));
  const [userProfile, setUserProfile] = useState(null);
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState('');
  const [authTab, setAuthTab] = useState('login');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCourseId, setCartCourseId] = useState(null);
  const [currentPlaylistId, setCurrentPlaylistId] = useState(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(1);

  // API data state
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);   // array of slugs
  const [wishlistIds, setWishlistIds] = useState([]);   // array of slugs
  const [loading, setLoading] = useState(true);

  // Load public catalog data on mount
  useEffect(() => {
    Promise.all([
      api.getCourses().then(r => setCourses(r.data)).catch(() => setCourses(INITIAL_COURSES)),
      api.getCategories().then(r => setCategories(r.data)).catch(() => setCategories(CATEGORIES)),
      api.getInstructors().then(r => setInstructors(r.data)).catch(() => setInstructors(INSTRUCTORS)),
      api.getTestimonials().then(r => setTestimonials(r.data)).catch(() => setTestimonials(TESTIMONIALS)),
    ]).finally(() => setLoading(false));
  }, []);

  // Load user state when logged in
  useEffect(() => {
    if (!isLoggedIn) {
      setEnrolledIds([]);
      setWishlistIds([]);
      return;
    }
    api.me().then(user => {
      setUserProfile({ name: user.name, email: user.email });
      // me returns db ids — we map to slugs via courses list
      setEnrolledIds(user.enrolled_course_ids ?? []);
      setWishlistIds(user.wishlist_course_ids ?? []);
    }).catch(() => {
      clearToken();
      setIsLoggedIn(false);
    });
  }, [isLoggedIn]);

  const selectedCourse = useMemo(
    () => courses.find(c => c.id === selectedCourseId) ?? null,
    [courses, selectedCourseId]
  );

  const filteredCourses = useMemo(() => courses.filter(course => {
    const matchesCategory = categoryFilter === 'all' || course.categoryKey === categoryFilter;
    const matchesSearch = !searchQuery || course.title.includes(searchQuery) || course.category?.includes(searchQuery) || course.instructorName?.includes(searchQuery);
    const matchesPrice = priceFilter === 'all' || (priceFilter === 'free' ? course.price === 0 : course.price > 0);
    return matchesCategory && matchesSearch && matchesPrice;
  }), [courses, categoryFilter, searchQuery, priceFilter]);

  // myCourses: array of course slugs (string ids) — kept for component compatibility
  const myCourses = useMemo(() => {
    return courses.filter(c => enrolledIds.includes(c.db_id)).map(c => c.id);
  }, [courses, enrolledIds]);

  const wishlist = useMemo(() => {
    return courses.filter(c => wishlistIds.includes(c.db_id)).map(c => c.id);
  }, [courses, wishlistIds]);

  const cartCourse = useMemo(() => courses.find(c => c.id === cartCourseId) ?? null, [courses, cartCourseId]);
  const discountedPrice = cartCourse ? Math.round(cartCourse.price * (1 - appliedDiscount / 100)) : 0;

  const showToast = useCallback((message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3500);
  }, []);

  const navigate = useCallback((page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, []);

  const toggleWishlist = useCallback(async (courseId, e) => {
    if (e) e.stopPropagation();
    if (!isLoggedIn) {
      showToast('يرجى تسجيل الدخول أولاً', 'error');
      navigate('auth');
      return;
    }
    try {
      const res = await api.toggleWishlist(courseId);
      const course = courses.find(c => c.id === courseId);
      if (course) {
        if (res.wishlisted) {
          setWishlistIds(ids => [...ids, course.db_id]);
          showToast('تمت إضافة المقرر إلى المفضلة ❤️');
        } else {
          setWishlistIds(ids => ids.filter(id => id !== course.db_id));
          showToast('تمت إزالة المقرر من المفضلة', 'info');
        }
      }
    } catch {
      showToast('حدث خطأ، حاول مرة أخرى', 'error');
    }
  }, [isLoggedIn, courses, showToast, navigate]);

  const viewCourseDetails = useCallback(async (courseSlug) => {
    // Try to load full course with curriculum if not already loaded
    const existing = courses.find(c => c.id === courseSlug);
    if (existing && existing.curriculum) {
      setSelectedCourseId(courseSlug);
      setCurrentPlaylistId(existing.youtubePlaylistId || null);
    } else {
      try {
        const res = await api.getCourse(courseSlug);
        const fullCourse = res.data;
        setCourses(prev => prev.map(c => c.id === courseSlug ? fullCourse : c));
        setSelectedCourseId(courseSlug);
        setCurrentPlaylistId(fullCourse.youtubePlaylistId || null);
      } catch {
        setSelectedCourseId(courseSlug);
        setCurrentPlaylistId(existing?.youtubePlaylistId || null);
      }
    }
    setCurrentVideoIndex(1);
    setCurrentPage('course-details');
    window.scrollTo(0, 0);
  }, [courses]);

  const handleBuyNow = useCallback(async (courseId, e) => {
    if (e) e.stopPropagation();
    if (myCourses.includes(courseId)) {
      showToast('أنت مشترك بالفعل في هذا المقرر!', 'info');
      navigate('my-courses');
      return;
    }
    const course = courses.find(c => c.id === courseId);
    if (course?.price === 0) {
      if (isLoggedIn) {
        try {
          await api.enroll(courseId);
          const dbId = course.db_id;
          setEnrolledIds(ids => [...ids, dbId]);
          showToast('تم التسجيل مجاناً! 🎉');
          viewCourseDetails(courseId);
        } catch {
          showToast('حدث خطأ في التسجيل', 'error');
        }
      } else {
        showToast('يرجى تسجيل الدخول للتسجيل', 'info');
        navigate('auth');
      }
      return;
    }
    if (!isLoggedIn) {
      showToast('يرجى تسجيل الدخول للشراء', 'info');
      navigate('auth');
      return;
    }
    setCartCourseId(courseId);
    setIsPaymentSuccess(false);
    setAppliedDiscount(0);
    setCouponCode('');
    navigate('checkout');
  }, [myCourses, courses, isLoggedIn, showToast, navigate, viewCourseDetails]);

  const handleLogin = useCallback(async (email, password) => {
    const res = await api.login(email, password);
    saveToken(res.token);
    setUserProfile({ name: res.user.name, email: res.user.email });
    setIsLoggedIn(true);
    return res;
  }, []);

  const handleRegister = useCallback(async (name, email, password) => {
    const res = await api.register(name, email, password);
    saveToken(res.token);
    setUserProfile({ name: res.user.name, email: res.user.email });
    setIsLoggedIn(true);
    return res;
  }, []);

  const handleLogout = useCallback(async () => {
    try { await api.logout(); } catch { /* ignore */ }
    clearToken();
    setIsLoggedIn(false);
    setUserProfile(null);
    showToast('تم تسجيل الخروج');
    navigate('home');
  }, [showToast, navigate]);

  const handleEnrollAfterCheckout = useCallback(async (courseSlug) => {
    if (!courseSlug) return;
    try {
      await api.enroll(courseSlug);
      const course = courses.find(c => c.id === courseSlug);
      if (course) {
        setEnrolledIds(ids => [...ids, course.db_id]);
      }
    } catch { /* ignore */ }
  }, [courses]);

  const value = {
    currentPage, navigate,
    selectedCourse, selectedCourseId,
    searchQuery, setSearchQuery,
    categoryFilter, setCategoryFilter,
    priceFilter, setPriceFilter,
    wishlist, toggleWishlist,
    myCourses,
    setMyCourses: (fn) => {
      // legacy setter — used by CheckoutPage after payment
      const newIds = typeof fn === 'function' ? fn(myCourses) : fn;
      const newlyAdded = newIds.filter(id => !myCourses.includes(id));
      newlyAdded.forEach(slug => handleEnrollAfterCheckout(slug));
    },
    isLoggedIn, setIsLoggedIn,
    userProfile, handleLogin, handleRegister, handleLogout,
    isPaymentSuccess, setIsPaymentSuccess,
    appliedDiscount, setAppliedDiscount,
    couponCode, setCouponCode,
    authTab, setAuthTab,
    toast,
    mobileMenuOpen, setMobileMenuOpen,
    cartCourse, cartCourseId, discountedPrice,
    currentPlaylistId, setCurrentPlaylistId,
    currentVideoIndex, setCurrentVideoIndex,
    filteredCourses,
    courses, categories, instructors, testimonials,
    loading,
    showToast, viewCourseDetails, handleBuyNow,
    enrolledIds, wishlistIds,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
