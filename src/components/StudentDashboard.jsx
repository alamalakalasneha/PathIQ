import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAssessment } from '../context/AssessmentContext';
import Overview from '../pages/StudentSections/Overview';
import AssessmentsPage from '../pages/StudentSections/AssessmentsPage';
import ResultsPage from '../pages/StudentSections/ResultsPage';
import CareersPage from '../pages/StudentSections/CareersPage';
import EngineeringCoursesPage from '../pages/StudentSections/EngineeringCoursesPage';
import CourseDetailPage from '../pages/StudentSections/CourseDetailPage';
import ResourcesPage from '../pages/StudentSections/ResourcesPage';

function StudentDashboard() {
  const { user, logout } = useAuth();
  const { results } = useAssessment();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('overview');

  const menuItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: 'fas fa-home', path: '/student' },
    { id: 'assessments', label: 'Take Assessments', icon: 'fas fa-clipboard-list', path: '/student/assessments' },
    { id: 'results', label: 'View Results', icon: 'fas fa-chart-bar', path: '/student/results', badge: results.length },
    { id: 'careers', label: 'Career Options', icon: 'fas fa-briefcase', path: '/student/careers' },
    { id: 'engineering', label: 'Engineering Courses', icon: 'fas fa-cogs', path: '/student/engineering' },
    { id: 'resources', label: 'Resources', icon: 'fas fa-book', path: '/student/resources' }
  ];

  useEffect(() => {
    const currentPath = location.pathname;
    const currentItem = menuItems.find(item => item.path === currentPath);
    if (currentItem) {
      setActiveSection(currentItem.id);
    }
  }, [location.pathname, menuItems]);

  const handleNavigation = (item) => {
    setActiveSection(item.id);
    navigate(item.path);
  };

  return (
    <div id="student-dashboard" className="page">
      <div className="dashboard-header">
        <h1>PATH IQ - Student Dashboard</h1>
        <div className="user-info">
          <div className="user-avatar">
            <i className="fas fa-user"></i>
          </div>
          <span>{user?.name || 'Student User'}</span>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </div>
      
      <div className="dashboard-content">
        <div className="sidebar">
          <ul className="sidebar-menu">
            {menuItems.map(item => (
              <li
                key={item.id}
                className={activeSection === item.id ? 'active' : ''}
                onClick={() => handleNavigation(item)}
              >
                <i className={item.icon}></i> 
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/assessments" element={<AssessmentsPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/engineering" element={<EngineeringCoursesPage />} />
            <Route path="/engineering/course/:courseId" element={<CourseDetailPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;