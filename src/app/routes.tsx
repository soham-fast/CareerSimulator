import { createBrowserRouter } from "react-router";
import { AppLayout } from "./components/AppLayout";
import { PublicLayout } from "./components/PublicLayout";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { RecommendationsPage } from "./pages/RecommendationsPage";
import { CareerPreviewPage } from "./pages/CareerPreviewPage";
import { SimulationPage } from "./pages/SimulationPage";
import { EvaluationPage } from "./pages/EvaluationPage";
import { ReportPage } from "./pages/ReportPage";
import { RoadmapPage } from "./pages/RoadmapPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ProfilePage } from "./pages/ProfilePage";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/signup", element: <SignupPage /> },
      { path: "/forgot-password", element: <ForgotPasswordPage /> },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      { path: "/onboarding", element: <OnboardingPage /> },
      { path: "/recommendations", element: <RecommendationsPage /> },
      { path: "/career/:id", element: <CareerPreviewPage /> },
      { path: "/simulation/:id", element: <SimulationPage /> },
      { path: "/evaluation/:id", element: <EvaluationPage /> },
      { path: "/report/:id", element: <ReportPage /> },
      { path: "/roadmap/:id", element: <RoadmapPage /> },
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/profile", element: <ProfilePage /> },
    ],
  },
]);
