import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TermsAndConditions } from './pages/TermsAndConditions';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { RefundPolicy } from './pages/RefundPolicy';
import { ShippingPolicy } from './pages/ShippingPolicy';
import { OrderTestPage } from './pages/OrderTestPage';
import { SitemapXml } from './pages/SitemapXml';
import { RobotsTxt } from './pages/RobotsTxt';
import { MainApp } from './MainApp';
import { Toaster } from './components/ui/sonner';
import { PageHead } from './components/PageHead';

export default function App() {
  return (
    <BrowserRouter>
      <PageHead />
      <Toaster />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/refund" element={<RefundPolicy />} />
        <Route path="/shipping" element={<ShippingPolicy />} />
        <Route path="/test-orders" element={<OrderTestPage />} />
        <Route path="/sitemap.xml" element={<SitemapXml />} />
        <Route path="/robots.txt" element={<RobotsTxt />} />
        <Route path="/customer-portal/*" element={<MainApp initialView="customer" />} />
        <Route path="/admin-portal/*" element={<MainApp initialView="admin" />} />
        <Route path="/delivery-portal/*" element={<MainApp initialView="delivery" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}