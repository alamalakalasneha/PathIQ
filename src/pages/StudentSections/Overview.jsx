import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAssessment } from '../../context/AssessmentContext';

function Overview() {
  const { user } = useAuth();
  const { results, careerRecommendations } = useAssessment();
  const navigate = useNavigate();

  const handleNavigation = (path, buttonElement) => {
    // Add click animation
    buttonElement.style.transform = 'scale(0.95)';
    buttonElement.style.transition = 'all 0.2s ease';
    
    setTimeout(() => {
      buttonElement.style.transform = 'scale(1)';
      // Navigate with smooth transition
      navigate(path);
    }, 150);
  };

  const completedAssessments = results.length;
  const averageScore = results.length > 0 
    ? Math.round(results.reduce((acc, r) => acc + r.score, 0) / results.length)
    : 0;

  return (
    <div className="overview-page">
      <div className="welcome-section">
        <h2 className="typing-text">Welcome back, {user?.name || 'Student'}!</h2>
        <p>Continue your career discovery journey</p>
      </div>

      <div className="overview-stats">
        <div className="stat-card stagger-item hover-lift">
          <div className="stat-icon">
            <i className="fas fa-clipboard-check"></i>
          </div>
          <div className="stat-content">
            <h3>{completedAssessments}</h3>
            <p>Assessments Completed</p>
            <span className="stat-change positive">+{completedAssessments > 0 ? '100' : '0'}% progress</span>
          </div>
        </div>
        
        <div className="stat-card stagger-item hover-lift">
          <div className="stat-icon">
            <i className="fas fa-trophy"></i>
          </div>
          <div className="stat-content">
            <h3>{averageScore}%</h3>
            <p>Average Score</p>
            <span className="stat-change positive">Above average</span>
          </div>
        </div>
        
        <div className="stat-card stagger-item hover-lift">
          <div className="stat-icon">
            <i className="fas fa-briefcase"></i>
          </div>
          <div className="stat-content">
            <h3>{careerRecommendations.length}</h3>
            <p>Career Matches</p>
            <span className="stat-change positive">Personalized</span>
          </div>
        </div>
        
        <div className="stat-card stagger-item hover-lift">
          <div className="stat-icon">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="stat-content">
            <h3>85%</h3>
            <p>Profile Completion</p>
            <span className="stat-change positive">Almost done</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="actions-list">
            <div className="action-item hover-lift">
              <i className="fas fa-play-circle action-icon-animate"></i>
              <div>
                <h4>Take Assessment</h4>
                <p>Start a new career assessment</p>
              </div>
              <button 
                className="action-btn action-btn-animate"
                onClick={(e) => handleNavigation('/student/assessments', e.target)}
              >
                Start
              </button>
            </div>
            <div className="action-item hover-lift">
              <i className="fas fa-chart-line action-icon-animate"></i>
              <div>
                <h4>View Progress</h4>
                <p>Check your assessment results</p>
              </div>
              <button 
                className="action-btn action-btn-animate"
                onClick={(e) => handleNavigation('/student/results', e.target)}
              >
                View
              </button>
            </div>
            <div className="action-item hover-lift">
              <i className="fas fa-search action-icon-animate"></i>
              <div>
                <h4>Explore Careers</h4>
                <p>Browse career recommendations</p>
              </div>
              <button 
                className="action-btn action-btn-animate"
                onClick={(e) => handleNavigation('/student/careers', e.target)}
              >
                Explore
              </button>
            </div>
          </div>
        </div>
        
        <div className="progress-section">
          <h3>Your Progress</h3>
          <div className="progress-chart">
            <div className="progress-item">
              <span>Personality Assessment</span>
              <div className="progress-bar">
                <div className="progress-fill highlight-progress" style={{width: '85%'}}></div>
              </div>
              <span className="progress-percentage">85%</span>
            </div>
            <div className="progress-item">
              <span>Skills Evaluation</span>
              <div className="progress-bar">
                <div className="progress-fill highlight-progress" style={{width: '72%'}}></div>
              </div>
              <span className="progress-percentage">72%</span>
            </div>
            <div className="progress-item">
              <span>Interest Inventory</span>
              <div className="progress-bar">
                <div className="progress-fill highlight-progress" style={{width: '58%'}}></div>
              </div>
              <span className="progress-percentage">58%</span>
            </div>
            <div className="progress-item">
              <span>Values Assessment</span>
              <div className="progress-bar">
                <div className="progress-fill highlight-progress" style={{width: '91%'}}></div>
              </div>
              <span className="progress-percentage">91%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Overview;