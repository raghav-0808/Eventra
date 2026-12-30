import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/auth/ProtectedRoute.jsx';
import PublicOnlyRoute from '../components/auth/PublicOnlyRoute.jsx';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import ProfilePage from '../pages/auth/ProfilePage.jsx';
import RegisterPage from '../pages/auth/RegisterPage.jsx';
import AdminDashboardPage from '../pages/dashboards/AdminDashboardPage.jsx';
import AttendeeDashboardPage from '../pages/dashboards/AttendeeDashboardPage.jsx';
import OrganizerDashboardPage from '../pages/dashboards/OrganizerDashboardPage.jsx';
import ScannerDashboardPage from '../pages/dashboards/ScannerDashboardPage.jsx';
import DesignSystemPage from '../pages/DesignSystemPage.jsx';
import EventDetailPage from '../pages/EventDetailPage.jsx';
import EventsPage from '../pages/EventsPage.jsx';
import HomePage from '../pages/HomePage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import OrganizerRegisterPage from '../pages/OrganizerRegisterPage.jsx';
import { USER_ROLES } from '../utils/roles.js';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/events/:id" element={<EventDetailPage />} />
      <Route path="/organizer/register" element={<OrganizerRegisterPage />} />
      <Route path="/ui-kit" element={<DesignSystemPage />} />

      {/* Public-only auth pages */}
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RegisterPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicOnlyRoute>
            <ForgotPasswordPage />
          </PublicOnlyRoute>
        }
      />

      {/* Any authenticated user */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Role-protected dashboards */}
      <Route
        path="/dashboard/attendee"
        element={
          <ProtectedRoute allowedRoles={[USER_ROLES.ATTENDEE]}>
            <AttendeeDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/organizer"
        element={
          <ProtectedRoute allowedRoles={[USER_ROLES.ORGANIZER]}>
            <OrganizerDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/scanner"
        element={
          <ProtectedRoute allowedRoles={[USER_ROLES.SCANNER]}>
            <ScannerDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/admin"
        element={
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
