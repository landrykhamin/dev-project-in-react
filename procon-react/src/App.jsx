// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Page Components
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage'; // Ensure this is imported
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

// Details Pages
import ServiceDetail from './pages/ServicesDetail';
import ProjectDetail from './pages/ProjectDetail'; // Import the project detail page
import ScrollToTop from './components/ScrollToTop';

const App = () => {
  return (
    <Router>
    <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/portfolio" element={<PortfolioPage />} /> {/* This route is now active */}
          <Route path="/portfolio/:id" element={<ProjectDetail />} /> {/* This route is now active */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;