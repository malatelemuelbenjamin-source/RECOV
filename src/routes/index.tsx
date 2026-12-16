import { Navigate, Route, Routes } from 'react-router-dom';
import { AboutPage } from '@/pages/AboutPage';
import { BrowseItemsPage } from '@/pages/BrowseItemsPage';
import { CategoriesPage } from '@/pages/CategoriesPage';
import { ContactPage } from '@/pages/ContactPage';
import { GetStartedPage } from '@/pages/GetStartedPage';
import { HomePage } from '@/pages/HomePage';
import { HowItWorksPage } from '@/pages/HowItWorksPage';
import { LoginPage } from '@/pages/LoginPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OrganizationsPage } from '@/pages/OrganizationsPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';

/**
 * Phase 1 public routes. Authentication, citizen portal, organization portal,
 * and admin routes remain planned in route-plan.ts and are not rendered until
 * their phase starts and a real feature backs them.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/browse-items" element={<BrowseItemsPage />} />
      <Route path="/categories" element={<CategoriesPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/organizations" element={<OrganizationsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/get-started" element={<GetStartedPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/lost-items" element={<Navigate to="/browse-items?type=lost" replace />} />
      <Route path="/found-items" element={<Navigate to="/browse-items?type=found" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
