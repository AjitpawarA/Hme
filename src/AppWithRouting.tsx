import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { SitemapXml } from './pages/SitemapXml';
import { RobotsTxt } from './pages/RobotsTxt';
import { TermsAndConditions } from './pages/TermsAndConditions';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { RefundPolicy } from './pages/RefundPolicy';
import { ShippingPolicy } from './pages/ShippingPolicy';
import App from './App';
import { Toaster } from './components/ui/sonner';

export default function AppWithRouting() {
  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        {/* SEO & Crawler Routes */}
        <Route path="/sitemap.xml" element={<SitemapXml />} />
        <Route path="/robots.txt" element={<RobotsTxt />} />
        
        {/* Policy Pages */}
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/refund" element={<RefundPolicy />} />
        <Route path="/shipping" element={<ShippingPolicy />} />
        
        {/* Portal Routes */}
        <Route path="/customer-portal/*" element={<App initialView="customer" />} />
        <Route path="/admin-portal/*" element={<App initialView="admin" />} />
        <Route path="/delivery-portal/*" element={<App initialView="delivery" />} />
        
        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
