import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import AboutPage from './pages/AboutPage/AboutPage';
import './App.scss';
import CoachingPage from './pages/CoachingPage/CoachingPage';
import SpeakingPage from './pages/SpeakingPage/SpeakingPage';
import ContactPage from './pages/ContactPage/ContactPage';
import TestimonialsPage from './pages/TestimonialsPage/TestimonialsPage';
import BookPage from './pages/BookPage/BookPage';
import AcademicPage from './pages/AcademicPage/AcademicPage';
import ServicePage from './pages/ServicePage/ServicePage';
import { nyc, boston, presentations, students } from './pages/ServicePage/servicePages';

// These routes have their own HTML documents in the production build.
// If a React link reaches one of them, let the browser load that document.
// A direct visit that received this app still has a usable fallback.
const entryPath = window.location.pathname;
function StandalonePage({ children }) {
  const { pathname } = useLocation();
  const needsDocument = import.meta.env.PROD && pathname !== entryPath;
  useEffect(() => {
    if (needsDocument) window.location.reload();
  }, [needsDocument]);
  return needsDocument ? null : children;
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StandalonePage><HomePage /></StandalonePage>} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/coaching" element={<CoachingPage />} />
          <Route path="/coaching/academic" element={<AcademicPage />} />
          <Route path="/coaching/nyc" element={<ServicePage page={nyc} />} />
          <Route path="/coaching/boston" element={<ServicePage page={boston} />} />
          <Route path="/coaching/presentations" element={<StandalonePage><ServicePage page={presentations} /></StandalonePage>} />
          <Route path="/coaching/students" element={<ServicePage page={students} />} />
          <Route path="/speaking" element={<SpeakingPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
