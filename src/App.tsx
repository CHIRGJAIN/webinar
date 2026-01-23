import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useAppStore } from "@/store";
import { RootLayout } from "@/components/layout";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import EventDetailsPage from "./pages/EventDetailsPage";
import CategoryPage from "./pages/CategoryPage";
import HostProfilePage from "./pages/HostProfilePage";
import PricingPage from "./pages/PricingPage";
import ForOrganizationsPage from "./pages/ForOrganizationsPage";
import HelpPage from "./pages/HelpPage";
import AuthRoutePage from "./pages/AuthRoutePage";
import DashboardPage from "./pages/DashboardPage";
import DashboardSettingsPage from "./pages/DashboardSettingsPage";
import HostDashboardPage from "./pages/HostDashboardPage";
import HostEventCreatePage from "./pages/HostEventCreatePage";
import PoliciesTermsPage from "./pages/PoliciesTermsPage";
import PoliciesPrivacyPage from "./pages/PoliciesPrivacyPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function AppContent() {
  const { theme } = useAppStore();
  
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/events/:slug" element={<EventDetailsPage />} />
        <Route path="/categories/:slug" element={<CategoryPage />} />
        <Route path="/hosts/:username" element={<HostProfilePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/for-organizations" element={<ForOrganizationsPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/login" element={<AuthRoutePage mode="login" />} />
        <Route path="/signup" element={<AuthRoutePage mode="signup" />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/settings" element={<DashboardSettingsPage />} />
        <Route path="/host" element={<HostDashboardPage />} />
        <Route path="/host/events/new" element={<HostEventCreatePage />} />
        <Route path="/policies/terms" element={<PoliciesTermsPage />} />
        <Route path="/policies/privacy" element={<PoliciesPrivacyPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
