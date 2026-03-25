import { Navigate, Route, Routes } from "react-router-dom";
import { AboutPage } from "@/pages/AboutPage";
import { AnalyticsPage } from "@/pages/AnalyticsPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { DeliveryTrackingPage } from "@/pages/DeliveryTrackingPage";
import { InventoryPage } from "@/pages/InventoryPage";
import { LandingPage } from "@/pages/LandingPage";
import { LoginPage } from "@/pages/LoginPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { RequestDetailsPage } from "@/pages/RequestDetailsPage";
import { SignupPage } from "@/pages/SignupPage";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/requests/:id" element={<RequestDetailsPage />} />
      <Route path="/delivery/:id" element={<DeliveryTrackingPage />} />
      <Route path="/inventory" element={<InventoryPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/analytics" element={<AnalyticsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes>
  );
}
