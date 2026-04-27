import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import AILegalEnginePage from './pages/AILegalEnginePage';
import DocumentAnalyzerPage from './pages/DocumentAnalyzerPage';
import CaseManagementPage from './pages/CaseManagementPage';
import AppointmentPage from './pages/AppointmentPage';
import SmartMatchingPage from './pages/SmartMatchingPage';
import ForumPage from './pages/ForumPage';
import AdminPage from './pages/AdminPage';
import ProfilePage from './pages/ProfilePage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import LawyerDashboardPage from './pages/LawyerDashboardPage';
import VolunteerDashboardPage from './pages/VolunteerDashboardPage';
import ProBonoDashboardPage from './pages/ProBonoDashboardPage';
import PendingApproval from './pages/PendingApproval';
import RejectedPage from './pages/RejectedPage';
import CompleteProfile from './pages/CompleteProfile';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useTheme } from './context/ThemeContext';

function AppContent() {
    const { theme } = useTheme();

    return (
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <AuthProvider>
                <LanguageProvider>
                    <NotificationProvider>
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/" element={<HomePage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />
                            <Route path="/about" element={<AboutPage />} />
                            <Route path="/complete-profile" element={<CompleteProfile />} />
                            <Route path="/pending-approval" element={<PendingApproval />} />
                            <Route path="/rejected" element={<RejectedPage />} />

                            {/* Dashboard Redirector */}
                            <Route path="/dashboard" element={
                                <ProtectedRoute>
                                    <DashboardPage />
                                </ProtectedRoute>
                            } />

                            {/* Client & Shared Dashboards (ACTIVE status required) */}
                            <Route path="/ai-consultations/*" element={
                                <ProtectedRoute requiredStatus="ACTIVE">
                                    <AILegalEnginePage />
                                </ProtectedRoute>
                            } />

                            <Route path="/document-analyzer/*" element={
                                <ProtectedRoute requiredStatus="ACTIVE">
                                    <DocumentAnalyzerPage />
                                </ProtectedRoute>
                            } />

                            <Route path="/case-management/*" element={
                                <ProtectedRoute requiredStatus="ACTIVE">
                                    <CaseManagementPage />
                                </ProtectedRoute>
                            } />

                            <Route path="/smart-match/*" element={
                                <ProtectedRoute requiredStatus="ACTIVE">
                                    <SmartMatchingPage />
                                </ProtectedRoute>
                            } />

                            <Route path="/appointments/*" element={
                                <ProtectedRoute requiredStatus="ACTIVE">
                                    <AppointmentPage />
                                </ProtectedRoute>
                            } />

                            <Route path="/forum" element={
                                <ProtectedRoute requiredStatus="ACTIVE">
                                    <ForumPage />
                                </ProtectedRoute>
                            } />

                            {/* Role-Specific Dashboards */}
                            <Route path="/lawyer-dashboard" element={
                                <ProtectedRoute requiredRole="LAWYER" requiredStatus="ACTIVE">
                                    <LawyerDashboardPage />
                                </ProtectedRoute>
                            } />

                            <Route path="/volunteer-dashboard" element={
                                <ProtectedRoute requiredRole={["VOLUNTEER_ADVISOR", "VOLUNTEER_REPRESENTATIVE"]} requiredStatus="ACTIVE">
                                    <VolunteerDashboardPage />
                                </ProtectedRoute>
                            } />

                            <Route path="/pro-bono-dashboard" element={
                                <ProtectedRoute requiredRole="PRO_BONO" requiredStatus="ACTIVE">
                                    <ProBonoDashboardPage />
                                </ProtectedRoute>
                            } />

                            <Route path="/admin/*" element={
                                <ProtectedRoute requiredRole="ADMIN">
                                    <AdminPage />
                                </ProtectedRoute>
                            } />

                            <Route path="/profile" element={
                                <ProtectedRoute>
                                    <ProfilePage />
                                </ProtectedRoute>
                            } />

                            {/* 404 */}
                            <Route path="*" element={<NotFoundPage />} />
                        </Routes>
                        <ToastContainer position="top-right" theme={theme === 'dark' ? 'dark' : 'light'} />
                    </NotificationProvider>
                </LanguageProvider>
            </AuthProvider>
        </Router>
    );
}

function App() {
    return <AppContent />;
}

export default App;
