import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activeSection, setActiveSection] = useState('admin-overview');

  const menuItems = [
    { id: 'admin-overview', label: 'Dashboard', icon: 'fas fa-tachometer-alt' },
    { id: 'manage-assessments', label: 'Manage Assessments', icon: 'fas fa-edit' },
    { id: 'user-management', label: 'User Management', icon: 'fas fa-users' },
    { id: 'course-management', label: 'Course Management', icon: 'fas fa-graduation-cap' },
    { id: 'career-recommendations', label: 'Career Recommendations', icon: 'fas fa-lightbulb' },
    { id: 'reports', label: 'Reports & Analytics', icon: 'fas fa-chart-pie' }
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'admin-overview':
        return (
          <div className="admin-dashboard-content">
            <div className="admin-header">
              <h2>System Overview</h2>
              <p>Monitor platform performance and user activity</p>
            </div>
            
            <div className="admin-stats-grid">
              <div className="admin-stat-card hover-lift">
                <div className="stat-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="stat-info">
                  <h3>1,247</h3>
                  <p>Total Users</p>
                  <span className="stat-change positive">+12% this month</span>
                </div>
              </div>
              
              <div className="admin-stat-card hover-lift">
                <div className="stat-icon">
                  <i className="fas fa-clipboard-check"></i>
                </div>
                <div className="stat-info">
                  <h3>3,582</h3>
                  <p>Assessments Taken</p>
                  <span className="stat-change positive">+8% this week</span>
                </div>
              </div>
              
              <div className="admin-stat-card hover-lift">
                <div className="stat-icon">
                  <i className="fas fa-briefcase"></i>
                </div>
                <div className="stat-info">
                  <h3>2,941</h3>
                  <p>Career Matches</p>
                  <span className="stat-change positive">+15% this month</span>
                </div>
              </div>
              
              <div className="admin-stat-card hover-lift">
                <div className="stat-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <div className="stat-info">
                  <h3>94.2%</h3>
                  <p>Success Rate</p>
                  <span className="stat-change positive">+2.1% this month</span>
                </div>
              </div>
            </div>

            <div className="admin-charts-section">
              <div className="chart-container">
                <h3>User Activity</h3>
                <div className="chart-placeholder">
                  <div className="chart-bars">
                    <div className="bar" style={{height: '60%'}}></div>
                    <div className="bar" style={{height: '80%'}}></div>
                    <div className="bar" style={{height: '45%'}}></div>
                    <div className="bar" style={{height: '90%'}}></div>
                    <div className="bar" style={{height: '70%'}}></div>
                    <div className="bar" style={{height: '85%'}}></div>
                    <div className="bar" style={{height: '95%'}}></div>
                  </div>
                </div>
              </div>
              
              <div className="recent-activity">
                <h3>Recent Activity</h3>
                <div className="activity-list">
                  <div className="activity-item">
                    <i className="fas fa-user-plus"></i>
                    <span>New user registered: John Doe</span>
                    <small>2 minutes ago</small>
                  </div>
                  <div className="activity-item">
                    <i className="fas fa-clipboard-check"></i>
                    <span>Assessment completed by Sarah Smith</span>
                    <small>5 minutes ago</small>
                  </div>
                  <div className="activity-item">
                    <i className="fas fa-briefcase"></i>
                    <span>Career match generated for Mike Johnson</span>
                    <small>8 minutes ago</small>
                  </div>
                  <div className="activity-item">
                    <i className="fas fa-star"></i>
                    <span>5-star rating received from Emma Wilson</span>
                    <small>12 minutes ago</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'manage-assessments':
        return (
          <div className="admin-dashboard-content">
            <div className="admin-header">
              <h2>Manage Assessments</h2>
              <button className="admin-btn">Add New Assessment</button>
            </div>
            <div className="admin-table">
              <table>
                <thead>
                  <tr>
                    <th>Assessment Type</th>
                    <th>Questions</th>
                    <th>Completion Rate</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Personality Assessment</td>
                    <td>25</td>
                    <td>87%</td>
                    <td><button className="admin-btn-small">Edit</button></td>
                  </tr>
                  <tr>
                    <td>Skills Evaluation</td>
                    <td>20</td>
                    <td>92%</td>
                    <td><button className="admin-btn-small">Edit</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'user-management':
        return (
          <div className="admin-dashboard-content">
            <div className="admin-header">
              <h2>User Management</h2>
              <button className="admin-btn">Export Users</button>
            </div>
            <div className="admin-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Assessments</th>
                    <th>Join Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>John Doe</td>
                    <td>john@example.com</td>
                    <td>3</td>
                    <td>2024-01-15</td>
                    <td><span className="status active">Active</span></td>
                  </tr>
                  <tr>
                    <td>Sarah Smith</td>
                    <td>sarah@example.com</td>
                    <td>2</td>
                    <td>2024-01-20</td>
                    <td><span className="status active">Active</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'course-management':
        return (
          <div className="admin-dashboard-content">
            <div className="admin-header">
              <h2>Course Management</h2>
              <p>Monitor engineering courses and student enrollments</p>
              <button className="admin-btn">Add New Course</button>
            </div>
            
            <div className="course-stats-grid">
              <div className="admin-stat-card">
                <div className="stat-icon">
                  <i className="fas fa-book-open"></i>
                </div>
                <div className="stat-info">
                  <h3>6</h3>
                  <p>Total Courses</p>
                  <span className="stat-change positive">+2 this month</span>
                </div>
              </div>
              
              <div className="admin-stat-card">
                <div className="stat-icon">
                  <i className="fas fa-user-graduate"></i>
                </div>
                <div className="stat-info">
                  <h3>2,847</h3>
                  <p>Total Enrollments</p>
                  <span className="stat-change positive">+18% this week</span>
                </div>
              </div>
              
              <div className="admin-stat-card">
                <div className="stat-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <div className="stat-info">
                  <h3>87%</h3>
                  <p>Completion Rate</p>
                  <span className="stat-change positive">+5% improvement</span>
                </div>
              </div>
              
              <div className="admin-stat-card">
                <div className="stat-icon"> 
                  <i className="fas fa-star"></i>
                </div>
                <div className="stat-info">
                  <h3>4.7</h3>
                  <p>Average Rating</p>
                  <span className="stat-change positive">+0.2 this month</span>
                </div>
              </div>
            </div>

            <div className="admin-table">
              <table>
                <thead>
                  <tr>
                    <th>Course Name</th>
                    <th>Level</th>
                    <th>Duration</th>
                    <th>Enrolled Students</th>
                    <th>Completion Rate</th>
                    <th>Rating</th>
                    <th>Price</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Software Engineering Fundamentals</td>
                    <td>Beginner</td>
                    <td>12 weeks</td>
                    <td>847</td>
                    <td>92%</td>
                    <td>4.9</td>
                    <td>Free</td>
                    <td><button className="admin-btn-small">Edit</button></td>
                  </tr>
                  <tr>
                    <td>Mechanical Engineering Design</td>
                    <td>Intermediate</td>
                    <td>10 weeks</td>
                    <td>523</td>
                    <td>85%</td>
                    <td>4.7</td>
                    <td>$149</td>
                    <td><button className="admin-btn-small">Edit</button></td>
                  </tr>
                  <tr>
                    <td>Electrical Circuit Analysis</td>
                    <td>Intermediate</td>
                    <td>8 weeks</td>
                    <td>412</td>
                    <td>88%</td>
                    <td>4.8</td>
                    <td>$129</td>
                    <td><button className="admin-btn-small">Edit</button></td>
                  </tr>
                  <tr>
                    <td>Civil Engineering Basics</td>
                    <td>Beginner</td>
                    <td>6 weeks</td>
                    <td>634</td>
                    <td>90%</td>
                    <td>4.6</td>
                    <td>Free</td>
                    <td><button className="admin-btn-small">Edit</button></td>
                  </tr>
                  <tr>
                    <td>Chemical Process Engineering</td>
                    <td>Advanced</td>
                    <td>14 weeks</td>
                    <td>287</td>
                    <td>82%</td>
                    <td>4.9</td>
                    <td>$199</td>
                    <td><button className="admin-btn-small">Edit</button></td>
                  </tr>
                  <tr>
                    <td>Aerospace Engineering Principles</td>
                    <td>Advanced</td>
                    <td>16 weeks</td>
                    <td>144</td>
                    <td>79%</td>
                    <td>4.8</td>
                    <td>$249</td>
                    <td><button className="admin-btn-small">Edit</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'career-recommendations':
        return (
          <div className="admin-dashboard-content">
            <div className="admin-header">
              <h2>Career Recommendations</h2>
              <p>Manage and monitor AI-powered career matching system</p>
            </div>
            
            <div className="recommendations-overview">
              <div className="rec-stats-grid">
                <div className="rec-stat-card hover-lift stagger-item">
                  <div className="rec-icon">
                    <i className="fas fa-brain"></i>
                  </div>
                  <div className="rec-content">
                    <h3>2,941</h3>
                    <p>Total Recommendations</p>
                    <span className="stat-change positive">+15% this month</span>
                  </div>
                </div>
                
                <div className="rec-stat-card hover-lift stagger-item">
                  <div className="rec-icon">
                    <i className="fas fa-bullseye"></i>
                  </div>
                  <div className="rec-content">
                    <h3>94.2%</h3>
                    <p>Accuracy Rate</p>
                    <span className="stat-change positive">+2.1% improvement</span>
                  </div>
                </div>
                
                <div className="rec-stat-card hover-lift stagger-item">
                  <div className="rec-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="rec-content">
                    <h3>1,847</h3>
                    <p>Active Users</p>
                    <span className="stat-change positive">+8% this week</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="recommendations-content">
              <div className="recent-recommendations">
                <h3>Recent Career Matches</h3>
                <div className="rec-list">
                  <div className="rec-item hover-lift stagger-item">
                    <div className="rec-user">
                      <div className="user-avatar-small">JS</div>
                      <div className="user-info">
                        <h4>John Smith</h4>
                        <p>Personality Assessment Completed</p>
                      </div>
                    </div>
                    <div className="rec-match">
                      <div className="match-career">Software Developer</div>
                      <div className="match-score">95% Match</div>
                    </div>
                    <div className="rec-status active">Active</div>
                  </div>
                  
                  <div className="rec-item hover-lift stagger-item">
                    <div className="rec-user">
                      <div className="user-avatar-small">MW</div>
                      <div className="user-info">
                        <h4>Maria Wilson</h4>
                        <p>Skills Evaluation Completed</p>
                      </div>
                    </div>
                    <div className="rec-match">
                      <div className="match-career">Data Scientist</div>
                      <div className="match-score">89% Match</div>
                    </div>
                    <div className="rec-status active">Active</div>
                  </div>
                  
                  <div className="rec-item hover-lift stagger-item">
                    <div className="rec-user">
                      <div className="user-avatar-small">AB</div>
                      <div className="user-info">
                        <h4>Alex Brown</h4>
                        <p>Interest Inventory Completed</p>
                      </div>
                    </div>
                    <div className="rec-match">
                      <div className="match-career">UX Designer</div>
                      <div className="match-score">92% Match</div>
                    </div>
                    <div className="rec-status pending">Pending</div>
                  </div>
                  
                  <div className="rec-item hover-lift stagger-item">
                    <div className="rec-user">
                      <div className="user-avatar-small">LJ</div>
                      <div className="user-info">
                        <h4>Lisa Johnson</h4>
                        <p>Values Assessment Completed</p>
                      </div>
                    </div>
                    <div className="rec-match">
                      <div className="match-career">Project Manager</div>
                      <div className="match-score">87% Match</div>
                    </div>
                    <div className="rec-status active">Active</div>
                  </div>
                </div>
              </div>
              
              <div className="top-careers">
                <h3>Top Recommended Careers</h3>
                <div className="career-rankings">
                  <div className="career-rank-item stagger-item">
                    <div className="rank-number">1</div>
                    <div className="career-info">
                      <h4>Software Developer</h4>
                      <p>847 recommendations</p>
                    </div>
                    <div className="trend up">↗ +12%</div>
                  </div>
                  
                  <div className="career-rank-item stagger-item">
                    <div className="rank-number">2</div>
                    <div className="career-info">
                      <h4>Data Scientist</h4>
                      <p>623 recommendations</p>
                    </div>
                    <div className="trend up">↗ +8%</div>
                  </div>
                  
                  <div className="career-rank-item stagger-item">
                    <div className="rank-number">3</div>
                    <div className="career-info">
                      <h4>UX Designer</h4>
                      <p>541 recommendations</p>
                    </div>
                    <div className="trend up">↗ +15%</div>
                  </div>
                  
                  <div className="career-rank-item stagger-item">
                    <div className="rank-number">4</div>
                    <div className="career-info">
                      <h4>Project Manager</h4>
                      <p>432 recommendations</p>
                    </div>
                    <div className="trend down">↘ -3%</div>
                  </div>
                  
                  <div className="career-rank-item stagger-item">
                    <div className="rank-number">5</div>
                    <div className="career-info">
                      <h4>Marketing Specialist</h4>
                      <p>387 recommendations</p>
                    </div>
                    <div className="trend up">↗ +6%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="admin-dashboard-content">
            <div className="admin-header">
              <h2>Reports & Analytics</h2>
              <p>Comprehensive insights and performance metrics</p>
              <button 
                className="admin-btn export-btn-animate"
                onClick={() => window.location.href = '/export-report'}
              >
                <i className="fas fa-download"></i>
                Export Report
              </button>
            </div>
            
            <div className="analytics-overview">
              <div className="analytics-stats-grid">
                <div className="analytics-card hover-lift stagger-item">
                  <div className="analytics-icon">
                    <i className="fas fa-chart-line"></i>
                  </div>
                  <div className="analytics-content">
                    <h3>3,582</h3>
                    <p>Total Assessments</p>
                    <div className="progress-mini">
                      <div className="progress-fill-mini" style={{width: '78%'}}></div>
                    </div>
                    <span className="analytics-change positive">+18% vs last month</span>
                  </div>
                </div>
                
                <div className="analytics-card hover-lift stagger-item">
                  <div className="analytics-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="analytics-content">
                    <h3>1,247</h3>
                    <p>Active Users</p>
                    <div className="progress-mini">
                      <div className="progress-fill-mini" style={{width: '65%'}}></div>
                    </div>
                    <span className="analytics-change positive">+12% vs last month</span>
                  </div>
                </div>
                
                <div className="analytics-card hover-lift stagger-item">
                  <div className="analytics-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="analytics-content">
                    <h3>14.2m</h3>
                    <p>Avg. Session Time</p>
                    <div className="progress-mini">
                      <div className="progress-fill-mini" style={{width: '82%'}}></div>
                    </div>
                    <span className="analytics-change positive">+5% vs last month</span>
                  </div>
                </div>
                
                <div className="analytics-card hover-lift stagger-item">
                  <div className="analytics-icon">
                    <i className="fas fa-trophy"></i>
                  </div>
                  <div className="analytics-content">
                    <h3>89.4%</h3>
                    <p>Completion Rate</p>
                    <div className="progress-mini">
                      <div className="progress-fill-mini" style={{width: '89%'}}></div>
                    </div>
                    <span className="analytics-change positive">+3% vs last month</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="analytics-content">
              <div className="chart-section">
                <div className="chart-card">
                  <h3>Assessment Trends</h3>
                  <div className="chart-container-large">
                    <div className="trend-chart">
                      <div className="chart-bars-large">
                        <div className="trend-bar stagger-item" style={{height: '45%'}} data-value="320"></div>
                        <div className="trend-bar stagger-item" style={{height: '62%'}} data-value="445"></div>
                        <div className="trend-bar stagger-item" style={{height: '38%'}} data-value="275"></div>
                        <div className="trend-bar stagger-item" style={{height: '78%'}} data-value="560"></div>
                        <div className="trend-bar stagger-item" style={{height: '85%'}} data-value="612"></div>
                        <div className="trend-bar stagger-item" style={{height: '92%'}} data-value="658"></div>
                        <div className="trend-bar stagger-item" style={{height: '100%'}} data-value="720"></div>
                      </div>
                      <div className="chart-labels">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="performance-metrics">
                  <h3>Performance Metrics</h3>
                  <div className="metrics-list">
                    <div className="metric-item stagger-item">
                      <div className="metric-label">User Engagement</div>
                      <div className="metric-bar">
                        <div className="metric-fill" style={{width: '94%'}}></div>
                      </div>
                      <div className="metric-value">94%</div>
                    </div>
                    
                    <div className="metric-item stagger-item">
                      <div className="metric-label">Assessment Quality</div>
                      <div className="metric-bar">
                        <div className="metric-fill" style={{width: '87%'}}></div>
                      </div>
                      <div className="metric-value">87%</div>
                    </div>
                    
                    <div className="metric-item stagger-item">
                      <div className="metric-label">Career Match Accuracy</div>
                      <div className="metric-bar">
                        <div className="metric-fill" style={{width: '91%'}}></div>
                      </div>
                      <div className="metric-value">91%</div>
                    </div>
                    
                    <div className="metric-item stagger-item">
                      <div className="metric-label">User Satisfaction</div>
                      <div className="metric-bar">
                        <div className="metric-fill" style={{width: '96%'}}></div>
                      </div>
                      <div className="metric-value">96%</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="insights-section">
                <div className="insights-card">
                  <h3>Key Insights</h3>
                  <div className="insights-list">
                    <div className="insight-item stagger-item">
                      <div className="insight-icon positive">
                        <i className="fas fa-arrow-up"></i>
                      </div>
                      <div className="insight-content">
                        <h4>Peak Usage Hours</h4>
                        <p>Most assessments taken between 2-4 PM</p>
                      </div>
                    </div>
                    
                    <div className="insight-item stagger-item">
                      <div className="insight-icon positive">
                        <i className="fas fa-star"></i>
                      </div>
                      <div className="insight-content">
                        <h4>Top Performing Assessment</h4>
                        <p>Personality Assessment has 96% completion rate</p>
                      </div>
                    </div>
                    
                    <div className="insight-item stagger-item">
                      <div className="insight-icon warning">
                        <i className="fas fa-exclamation-triangle"></i>
                      </div>
                      <div className="insight-content">
                        <h4>Attention Needed</h4>
                        <p>Skills Assessment dropout rate increased by 5%</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="recent-reports">
                  <h3>Recent Reports</h3>
                  <div className="reports-list">
                    <div className="report-item stagger-item">
                      <div className="report-icon">
                        <i className="fas fa-file-chart"></i>
                      </div>
                      <div className="report-info">
                        <h4>Monthly Assessment Report</h4>
                        <p>Generated 2 hours ago</p>
                      </div>
                      <button className="download-btn">Download</button>
                    </div>
                    
                    <div className="report-item stagger-item">
                      <div className="report-icon">
                        <i className="fas fa-chart-pie"></i>
                      </div>
                      <div className="report-info">
                        <h4>User Demographics Analysis</h4>
                        <p>Generated yesterday</p>
                      </div>
                      <button className="download-btn">Download</button>
                    </div>
                    
                    <div className="report-item stagger-item">
                      <div className="report-icon">
                        <i className="fas fa-chart-bar"></i>
                      </div>
                      <div className="report-info">
                        <h4>Career Trends Report</h4>
                        <p>Generated 3 days ago</p>
                      </div>
                      <button className="download-btn">Download</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="admin-dashboard-content">
            <div className="admin-header">
              <h2>{menuItems.find(item => item.id === activeSection)?.label}</h2>
            </div>
            <p>Content for {activeSection} coming soon...</p>
          </div>
        );
    }
  };

  return (
    <div id="admin-dashboard" className="page">
      <div className="dashboard-header">
        <h1>PATH IQ - Admin Dashboard</h1>
        <div className="user-info">
          <div className="user-avatar">
            <i className="fas fa-user-cog"></i>
          </div>
          <span>{user?.name || 'Admin User'}</span>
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
                onClick={() => setActiveSection(item.id)}
              >
                <i className={item.icon}></i> {item.label}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="main-content">
          {renderSection()}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;