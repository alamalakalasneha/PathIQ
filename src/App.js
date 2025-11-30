import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AssessmentProvider } from './context/AssessmentContext';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';
import ExportReportPage from './pages/ExportReportPage';
import './App.css';

function AppRoutes() {
  const { user, isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route 
        path="/login" 
        element={!isAuthenticated ? <LoginPage /> : <Navigate to={user?.type === 'admin' ? '/admin' : '/student'} />} 
      />
      <Route 
        path="/signup" 
        element={!isAuthenticated ? <SignupPage /> : <Navigate to={user?.type === 'admin' ? '/admin' : '/student'} />} 
      />
      <Route 
        path="/student/*" 
        element={isAuthenticated && user?.type === 'student' ? <StudentDashboard /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/admin/*" 
        element={isAuthenticated && user?.type === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/export-report" 
        element={isAuthenticated && user?.type === 'admin' ? <ExportReportPage /> : <Navigate to="/login" />} 
      />
      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <AssessmentProvider>
        <Router>
          <div className="App">
            <AppRoutes />
          </div>
        </Router>
      </AssessmentProvider>
    </AuthProvider>
  );
}

export default App;
