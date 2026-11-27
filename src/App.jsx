import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import PatiosHardscapesPage from './pages/PatiosHardscapesPage';
import OutdoorLivingPage from './pages/OutdoorLivingPage';
import ConsultationPage from './pages/ConsultationPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="w-full min-h-screen flex flex-col bg-estate-950 text-estate-100 selection:bg-gold-500 selection:text-estate-950">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/patios-hardscapes" element={<PatiosHardscapesPage />} />
            <Route path="/outdoor-living" element={<OutdoorLivingPage />} />
            <Route path="/consultation" element={<ConsultationPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
