import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import SolutionsPage from './pages/SolutionsPage';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Locations from './pages/Locations';
import CodeOfConduct from './pages/CodeOfConduct';
import EthicsHotline from './pages/EthicsHotline';
import TermsConditions from './pages/TermsConditions';
import PrivacyStatement from './pages/PrivacyStatement';
import Governance from './pages/Governance';
import SiteMap from './pages/SiteMap';
import CookieSettings from './pages/CookieSettings';
import NewsFeatures from './pages/NewsFeatures';
import Suppliers from './pages/Suppliers';
import FAQ from './pages/FAQ';
import ShippingPolicy from './pages/ShippingPolicy';
import ReturnsRefund from './pages/ReturnsRefund';
import NotFound from './pages/NotFound';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <CookieConsent />
        <div className="app-wrapper">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/news" element={<NewsFeatures />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/shipping-policy" element={<ShippingPolicy />} />
            <Route path="/returns-refunds" element={<ReturnsRefund />} />
            <Route path="/code-of-conduct" element={<CodeOfConduct />} />
            <Route path="/ethics-hotline" element={<EthicsHotline />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />
            <Route path="/privacy-statement" element={<PrivacyStatement />} />
            <Route path="/governance" element={<Governance />} />
            <Route path="/site-map" element={<SiteMap />} />
            <Route path="/cookie-settings" element={<CookieSettings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
