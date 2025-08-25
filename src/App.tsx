import { lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "sonner";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import PageLayout from "./components/layout/PageLayout";
import { AuthProvider } from "./context/AuthContext";
import "./App.css";

// Lazy loaded page components
const HomePage = lazy(() => import("./pages/HomePage"));
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("./pages/auth/RegisterPage"));
const ForgotPasswordPage = lazy(
  () => import("./pages/auth/ForgotPasswordPage")
);
const VerifyEmailPage = lazy(() => import("./components/auth/VerifyEmailPage"));
const DashboardPage = lazy(() => import("./pages/dashboard/DashboardPage"));
const NewContestPage = lazy(() => import("./pages/dashboard/NewContestPage"));

// Dashboard pages
const ActiveContestsPage = lazy(
  () => import("./pages/dashboard/ActiveContestsPage")
);
const PastContestsPage = lazy(
  () => import("./pages/dashboard/PastContestsPage")
);
const FansPage = lazy(() => import("./pages/dashboard/FansPage"));
const AnalyticsPage = lazy(() => import("./pages/dashboard/AnalyticsPage"));
const DashboardLeaderboardsPage = lazy(
  () => import("./pages/dashboard/LeaderboardsPage")
);
const SettingsPage = lazy(() => import("./pages/dashboard/SettingsPage"));
const DashboardHelpCenterPage = lazy(() => import("./pages/dashboard/HelpCenterPage"));

// Public contest pages
const ContestsPage = lazy(() => import("./pages/ContestsPage"));
const ContestDetailPage = lazy(() => import("./pages/ContestDetailPage"));
const HowItWorksPage = lazy(() => import("./pages/HowItWorksPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const AboutUsPage = lazy(() => import("./pages/AboutUsPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

// User profile and management
const UserProfilePage = lazy(() => import("./pages/UserProfilePage"));
const SubscriptionManagementPage = lazy(
  () => import("./pages/SubscriptionManagementPage")
);
const VotePackagesPage = lazy(() => import("./pages/VotePackagesPage"));

// Interactive features
const PollManagementPage = lazy(() => import("./pages/PollManagementPage"));
const PredictionsPage = lazy(() => import("./pages/PredictionsPage"));

// Newly created pages
const BlogPage = lazy(() => import("./pages/BlogPage"));
const PublicLeaderboardsPage = lazy(() => import("./pages/LeaderboardsPage"));
const CompetitionsPage = lazy(() => import("./pages/CompetitionsPage"));
const CaseStudiesPage = lazy(() => import("./pages/CaseStudiesPage"));
const CareersPage = lazy(() => import("./pages/CareersPage"));
const PressPage = lazy(() => import("./pages/PressPage"));
const CookiePolicyPage = lazy(() => import("./pages/CookiePolicyPage"));
const APIPage = lazy(() => import("./pages/APIPage"));
const PublicHelpCenterPage = lazy(() => import("./pages/HelpCenterPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));

// Loading fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-blue-600 animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" richColors />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Auth routes without navbar/footer */}
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/register" element={<RegisterPage />} />
            <Route
              path="/auth/forgot-password"
              element={<ForgotPasswordPage />}
            />
            <Route path="/auth/verify-email" element={<VerifyEmailPage />} />

            {/* Main routes with layout */}
            <Route path="/" element={
              <PageLayout>
                <HomePage />
              </PageLayout>
            } />

            {/* Contest routes */}
            <Route path="/contests" element={
              <PageLayout>
                <ContestsPage />
              </PageLayout>
            } />
            
            <Route path="/contests/:contestId" element={
              <PageLayout>
                <ContestDetailPage />
              </PageLayout>
            } />

            {/* Dashboard routes */}
            <Route
              path="/dashboard"
              element={
                <DashboardLayout>
                  <DashboardPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/new-contest"
              element={
                <DashboardLayout>
                  <NewContestPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/contests"
              element={
                <DashboardLayout>
                  <ActiveContestsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/past-contests"
              element={
                <DashboardLayout>
                  <PastContestsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/fans"
              element={
                <DashboardLayout>
                  <FansPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/analytics"
              element={
                <DashboardLayout>
                  <AnalyticsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/leaderboards"
              element={
                <DashboardLayout>
                  <DashboardLeaderboardsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/settings"
              element={
                <DashboardLayout>
                  <SettingsPage />
                </DashboardLayout>
              }
            />
            <Route
              path="/dashboard/help"
              element={
                <DashboardLayout>
                  <DashboardHelpCenterPage />
                </DashboardLayout>
              }
            />

            {/* User profile and management */}
            <Route
              path="/profile/:userId"
              element={
                <PageLayout>
                  <UserProfilePage />
                </PageLayout>
              }
            />
            
            <Route
              path="/settings"
              element={
                <PageLayout>
                  <SettingsPage />
                </PageLayout>
              }
            />
            <Route
              path="/subscription-management"
              element={
                <PageLayout>
                  <SubscriptionManagementPage />
                </PageLayout>
              }
            />
            <Route
              path="/vote-packages"
              element={
                <PageLayout>
                  <VotePackagesPage />
                </PageLayout>
              }
            />

            {/* Interactive features */}
            <Route
              path="/contests/:contestId/polls"
              element={
                <PageLayout>
                  <PollManagementPage />
                </PageLayout>
              }
            />
            <Route
              path="/contests/:contestId/predictions"
              element={
                <PageLayout>
                  <PredictionsPage />
                </PageLayout>
              }
            />

            {/* Public pages */}
            <Route path="/how-it-works" element={
              <PageLayout>
                <HowItWorksPage />
              </PageLayout>
            } />
            
            <Route path="/pricing" element={
              <PageLayout>
                <PricingPage />
              </PageLayout>
            } />
            
            <Route path="/about" element={
              <PageLayout>
                <AboutUsPage />
              </PageLayout>
            } />
            
            <Route path="/terms" element={
              <PageLayout>
                <TermsPage />
              </PageLayout>
            } />
            
            <Route path="/privacy" element={
              <PageLayout>
                <PrivacyPage />
              </PageLayout>
            } />
            
            <Route path="/contact" element={
              <PageLayout>
                <ContactPage />
              </PageLayout>
            } />
            
            {/* Newly added routes */}
            <Route path="/blog" element={
              <PageLayout>
                <BlogPage />
              </PageLayout>
            } />
            
            <Route path="/leaderboards" element={
              <PageLayout>
                <PublicLeaderboardsPage />
              </PageLayout>
            } />
            
            <Route path="/competitions" element={
              <PageLayout>
                <CompetitionsPage />
              </PageLayout>
            } />
            
            <Route path="/case-studies" element={
              <PageLayout>
                <CaseStudiesPage />
              </PageLayout>
            } />
            
            <Route path="/careers" element={
              <PageLayout>
                <CareersPage />
              </PageLayout>
            } />
            
            <Route path="/press" element={
              <PageLayout>
                <PressPage />
              </PageLayout>
            } />
            
            <Route path="/cookie-policy" element={
              <PageLayout>
                <CookiePolicyPage />
              </PageLayout>
            } />
            
            <Route path="/api" element={
              <PageLayout>
                <APIPage />
              </PageLayout>
            } />
            
            <Route path="/help-center" element={
              <PageLayout>
                <PublicHelpCenterPage />
              </PageLayout>
            } />
            
            <Route path="/privacy-policy" element={
              <PageLayout>
                <PrivacyPolicyPage />
              </PageLayout>
            } />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Router>
    </AuthProvider>
  );
}
