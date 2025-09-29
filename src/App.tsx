import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/Layout/DashboardLayout";
import Index from "./pages/Index";
import Login from "./pages/Login";
import RecommendationEngine from "./pages/RecommendationEngine";
import AdminDashboard from "./pages/admin/AdminDashboard";
import PractitionersPage from "./pages/admin/PractitionersPage";
import PatientsPage from "./pages/admin/PatientsPage";
import AnalyticsPage from "./pages/admin/AnalyticsPage";
import SessionsPage from "./pages/admin/SessionsPage";
import AdminInventoryPage from "./pages/admin/InventoryPage";
import PractitionerDashboard from "./pages/practitioner/PractitionerDashboard";
import PractitionerPatients from "./pages/practitioner/PractitionerPatients";
import PractitionerAppointments from "./pages/practitioner/PractitionerAppointments";
import PractitionerNotes from "./pages/practitioner/PractitionerNotes";
import PractitionerInventoryPage from "./pages/practitioner/InventoryPage";
import NotesGeneratorPage from "./pages/practitioner/NotesGeneratorPage";
import PatientLanding from "./pages/patient/PatientLanding";
import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientTherapy from "./pages/patient/PatientTherapy";
import PatientAppointments from "./pages/patient/PatientAppointments";
import PatientProgress from "./pages/patient/PatientProgress";
import PatientFeedback from "./pages/patient/PatientFeedback";
import SettingsPage from "./pages/SettingsPage";
import ProfileSettings from "./pages/ProfileSettings";
import Schedule from "./pages/schedule/Schedule";
import TherapyDetail from "./pages/TherapyDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            
            {/* Protected Dashboard Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              {/* Admin Routes */}
              <Route path="admin" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="admin/practitioners" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <PractitionersPage />
                </ProtectedRoute>
              } />
              <Route path="admin/patients" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <PatientsPage />
                </ProtectedRoute>
              } />
              <Route path="admin/analytics" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AnalyticsPage />
                </ProtectedRoute>
              } />
              <Route path="admin/sessions" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <SessionsPage />
                </ProtectedRoute>
              } />
              <Route path="admin/inventory" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminInventoryPage />
                </ProtectedRoute>
              } />
              
              {/* Practitioner Routes */}
              <Route path="practitioner" element={
                <ProtectedRoute allowedRoles={['practitioner']}>
                  <PractitionerDashboard />
                </ProtectedRoute>
              } />
              <Route path="practitioner/patients" element={
                <ProtectedRoute allowedRoles={['practitioner']}>
                  <PractitionerPatients />
                </ProtectedRoute>
              } />
              <Route path="practitioner/appointments" element={
                <ProtectedRoute allowedRoles={['practitioner']}>
                  <PractitionerAppointments />
                </ProtectedRoute>
              } />
              <Route path="practitioner/notes" element={
                <ProtectedRoute allowedRoles={['practitioner']}>
                  <PractitionerNotes />
                </ProtectedRoute>
              } />
              <Route path="practitioner/inventory" element={
                <ProtectedRoute allowedRoles={['practitioner']}>
                  <PractitionerInventoryPage />
                </ProtectedRoute>
              } />
              <Route path="practitioner/notes-generator" element={
                <ProtectedRoute allowedRoles={['practitioner']}>
                  <NotesGeneratorPage />
                </ProtectedRoute>
              } />
              
              {/* Patient Routes */}
              <Route path="patient" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientLanding />
                </ProtectedRoute>
              } />
              <Route path="patient/dashboard" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientDashboard />
                </ProtectedRoute>
              } />
              <Route path="patient/recommendation" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <RecommendationEngine />
                </ProtectedRoute>
              } />
              <Route path="patient/therapy" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientTherapy />
                </ProtectedRoute>
              } />
              {/* 👇 This is the correct placement for your new route */}
              <Route path="patient/therapy/:id" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <TherapyDetail />
                </ProtectedRoute>
              } />
              <Route path="patient/appointments" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientAppointments />
                </ProtectedRoute>
              } />
              <Route path="patient/progress" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientProgress />
                </ProtectedRoute>
              } />
              <Route path="patient/feedback" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <PatientFeedback />
                </ProtectedRoute>
              } />
              
              {/* Common Routes */}
              <Route path="schedule" element={
                <ProtectedRoute>
                  <Schedule />
                </ProtectedRoute>
              } />
              <Route path="settings" element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              } />
              <Route path="profile" element={
                <ProtectedRoute>
                  <ProfileSettings />
                </ProtectedRoute>
              } />
              
              {/* Default redirect based on role */}
              <Route index element={<Navigate to="/dashboard/patient" replace />} />
            </Route>
            
            {/* Standalone Protected Routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Navigate to="/dashboard/admin" replace />
              </ProtectedRoute>
            } />
            <Route path="/schedule" element={
              <ProtectedRoute>
                <Navigate to="/dashboard/schedule" replace />
              </ProtectedRoute>
            } />
            <Route path="/settings" element={
              <ProtectedRoute>
                <Navigate to="/dashboard/settings" replace />
              </ProtectedRoute>
            } />
            
            {/* Catch all - 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
