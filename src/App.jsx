import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SEO from './components/SEO';
import AOS from 'aos';

const Home       = lazy(() => import('./pages/Home'));
const About      = lazy(() => import('./pages/About'));
const Search     = lazy(() => import('./pages/Search'));
const Blog       = lazy(() => import('./pages/Blog'));
const FAQ        = lazy(() => import('./pages/FAQ'));
const Contact    = lazy(() => import('./pages/Contact'));
const Services   = lazy(() => import('./pages/Services'));
const Properties = lazy(() => import('./pages/Properties'));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]" aria-label="Chargement en cours">
    <div className="w-10 h-10 rounded-full border-4 border-emerald-200 border-t-emerald-500 animate-spin" />
  </div>
);

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }, []);

  return (
    <Router>
      <SEO />
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/"           element={<Home />} />
              <Route path="/about"      element={<About />} />
              <Route path="/search"     element={<Search />} />
              <Route path="/blog"       element={<Blog />} />
              <Route path="/faq"        element={<FAQ />} />
              <Route path="/contact"    element={<Contact />} />
              <Route path="/services"   element={<Services />} />
              <Route path="/properties" element={<Properties />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App; 