import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AutophagyCalculatorPage from './pages/AutophagyCalculatorPage'
import FastingSchedulePage from './pages/FastingSchedulePage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsConditionsPage from './pages/TermsConditionsPage'
import ContactUsPage from './pages/ContactUsPage'
import BlogListingPage from './pages/BlogListingPage'
import BlogPostPage from './pages/BlogPostPage'
import ReportAuditPage from './pages/ReportAuditPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/autophagy-calculator" element={<AutophagyCalculatorPage />} />
        <Route path="/fasting-schedule-generator" element={<FastingSchedulePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
        <Route path="/contact-us" element={<ContactUsPage />} />
        <Route path="/blog" element={<BlogListingPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/report-audit" element={<ReportAuditPage />} />
        <Route path="/report-audit/" element={<ReportAuditPage />} />
        {/* Unknown URLs used to render a blank page; send them home instead. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CookieBanner />
    </BrowserRouter>
  )
}
