import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import WorkGalleryPage from './pages/WorkGalleryPage';
import WorkDetailPage from './pages/WorkDetailPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import InsightDetailPage from './pages/InsightDetailPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import StartProjectPage from './pages/StartProjectPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#121212] text-white">
      <ScrollManager />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkGalleryPage />} />
          <Route path="/work/:slug" element={<WorkDetailPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/insights/:slug" element={<InsightDetailPage />} />
          <Route path="/start-project" element={<StartProjectPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />
      <FloatingActions />
    </div>
  );
}
