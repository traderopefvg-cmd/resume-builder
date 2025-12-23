import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './features/landing/LandingPage';
import { AuthPage } from './features/auth/AuthPage';
import { Dashboard } from './features/dashboard/Dashboard';
import { EditorPage } from './features/editor/EditorPage';
import { TemplatesPage } from './features/templates/TemplatesPage';
import { AIGenerator } from './features/ai/AIGenerator';
import { UploadResume } from './features/onboarding/UploadResume';
import { AuthProvider, useAuth } from './features/auth/AuthContext';
import { Navigate } from 'react-router-dom';

// Mock Protected Route wrapper (Pass through for now)
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/auth" />;

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/templates"
            element={
              <ProtectedRoute>
                <TemplatesPage />
              </ProtectedRoute>
            }
          />
          <Route path="/ai-generator" element={<ProtectedRoute><AIGenerator /></ProtectedRoute>} />
          <Route path="/upload-resume" element={<ProtectedRoute><UploadResume /></ProtectedRoute>} />
          <Route path="/editor/:id" element={<ProtectedRoute><EditorPage /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
