const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1';

function getToken() {
  return localStorage.getItem('auth_token');
}

async function request(method, path, body = null) {
  const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message = data?.message ?? data?.errors ? Object.values(data.errors).flat().join(' ') : 'حدث خطأ.';
    throw new Error(message);
  }

  return data;
}

const get = (path) => request('GET', path);
const post = (path, body) => request('POST', path, body);

export const api = {
  // Courses
  getCourses: (params = {}) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v && v !== 'all'))
    ).toString();
    return get(`/courses${qs ? `?${qs}` : ''}`);
  },
  getCourse: (slug) => get(`/courses/${slug}`),

  // Catalog
  getCategories: () => get('/categories'),
  getInstructors: () => get('/instructors'),
  getTestimonials: () => get('/testimonials'),

  // Auth
  register: (name, email, password) => post('/auth/register', { name, email, password }),
  login: (email, password) => post('/auth/login', { email, password }),
  logout: () => post('/auth/logout'),
  me: () => get('/auth/me'),

  // User
  getEnrollments: () => get('/user/enrollments'),
  enroll: (slug) => post(`/user/enrollments/${slug}`),
  getWishlist: () => get('/user/wishlist'),
  toggleWishlist: (slug) => post(`/user/wishlist/${slug}`),
  toggleLessonProgress: (lessonId) => post(`/user/progress/lesson/${lessonId}`),

  // Coupon
  validateCoupon: (code) => post('/coupons/validate', { code }),
};

export function saveToken(token) {
  localStorage.setItem('auth_token', token);
}

export function clearToken() {
  localStorage.removeItem('auth_token');
}
