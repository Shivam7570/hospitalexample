import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useHospital } from './context/HospitalContext';
import { Layout } from './components/Layout';
import {
  AboutPage, ArticlePage, CareersPage, ContactPage, DepartmentDetailPage, DepartmentsPage,
  DiagnosticsPage, DoctorDetailPage, DoctorsPage, EmergencyPage, FacilitiesPage, FaqPage,
  FeedbackPage, HomePage, LegalPage, NewsPage, NotFoundPage, PackagesPage, PatientsPage, SitemapPage,
} from './pages/PublicPages';
import BookPage from './pages/BookPage';
import PortalPage from './pages/PortalPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const { pathname } = useLocation();
  const { db } = useHospital();

  useEffect(() => {
    window.scrollTo(0, 0);
    const appEl = document.getElementById('app');
    const h1 = appEl?.querySelector('h1')?.textContent;
    document.title = `${pathname !== '/' && h1 ? `${h1} | ` : ''}${db.site.name} ${db.site.type}`;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm || pathname.startsWith('/admin') || !appEl) return;

    const nodes = appEl.querySelectorAll('.sec h2, .card, .x-help a, .x-mosaic a, .two > .art');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.unobserve(entry.target);
          entry.target.classList.add('in');
          setTimeout(() => entry.target.classList.remove('rv', 'in'), 700);
        });
      },
      { threshold: 0.08 }
    );
    nodes.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
      el.classList.add('rv');
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, [pathname, db.site.name, db.site.type]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/department/:id" element={<DepartmentDetailPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctor/:id" element={<DoctorDetailPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/diagnostics" element={<DiagnosticsPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/patients" element={<PatientsPage />} />
        <Route path="/patients/:id" element={<PatientsPage />} />
        <Route path="/book" element={<BookPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/emergency" element={<EmergencyPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/article/:id" element={<ArticlePage />} />
        <Route path="/sitemap" element={<SitemapPage />} />
        <Route path="/privacy" element={<LegalPage docKey="privacy" />} />
        <Route path="/terms" element={<LegalPage docKey="terms" />} />
        <Route path="/disclaimer" element={<LegalPage docKey="disclaimer" />} />
        <Route path="/portal" element={<PortalPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
