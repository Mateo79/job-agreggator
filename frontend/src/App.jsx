import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AllJobsPage from './pages/AllJobsPage';
import JobDetailPage from './pages/JobDetailPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import SettingsPage from './pages/SettingsPage';
import ProtectedRoute from './components/ProtectedRoutes';
import Admin from './pages/Admin';
import CompanyApplications from './pages/CompanyApplications';
import CompanyDashboard from './pages/CompanyDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/offres"
          element={
            <ProtectedRoute>
              <AllJobsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/job/:id"
          element={
            <ProtectedRoute>
              <JobDetailPage />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole={["admin"]}>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/CompanyApplications"
          element={
            <ProtectedRoute >
              <CompanyApplications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/CompanyDashboard"
          element={
            <ProtectedRoute >
              <CompanyDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
