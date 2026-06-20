import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import MyCoursesPage from './pages/MyCoursesPage';
import CourseDetailsPage from './pages/CourseDetailsPage';
import CheckoutPage from './pages/CheckoutPage';
import AuthPage from './pages/AuthPage';

function AppShell() {
  const { currentPage } = useApp();
  return (
    <div className="min-h-screen flex flex-col selection:bg-[#4F46E5] selection:text-white">
      <Toast />
      <Navbar />
      <main className="flex-grow">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'courses' && <CoursesPage />}
        {currentPage === 'my-courses' && <MyCoursesPage />}
        {currentPage === 'course-details' && <CourseDetailsPage />}
        {currentPage === 'checkout' && <CheckoutPage />}
        {currentPage === 'auth' && <AuthPage />}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
