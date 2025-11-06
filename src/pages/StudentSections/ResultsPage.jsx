import React, { useState, useEffect } from 'react';
import { useAssessment } from '../../context/AssessmentContext';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

function ResultsPage() {
  const { results, careerRecommendations } = useAssessment();
  const [selectedResult, setSelectedResult] = useState(null);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    if (results.length > 0) {
      generateChartData();
    }
  }, [results]);

  const generateChartData = () => {
    const data = results.map(result => ({
      type: result.type,
      score: result.score,
      date: new Date(result.completedAt).toLocaleDateString()
    }));
    setChartData(data);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#4CAF50';
    if (score >= 60) return '#FF9800';
    return '#F44336';
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Improvement';
  };

  if (results.length === 0) {
    return (
      <div className="results-page">
        <div className="page-header">
          <h2>Assessment Results</h2>
          <p>Track your progress and view detailed analysis</p>
        </div>
        
        <div className="results-empty-dashboard">
          <div className="empty-stats-grid">
            <div className="stat-card hover-lift">
              <div className="stat-icon">
                <i className="fas fa-clipboard-check"></i>
              </div>
              <div className="stat-content">
                <h3>0</h3>
                <p>Assessments Completed</p>
                <span className="stat-change neutral">Get started</span>
              </div>
            </div>
            
            <div className="stat-card hover-lift">
              <div className="stat-icon">
                <i className="fas fa-trophy"></i>
              </div>
              <div className="stat-content">
                <h3>-</h3>
                <p>Average Score</p>
                <span className="stat-change neutral">No data yet</span>
              </div>
            </div>
            
            <div className="stat-card hover-lift">
              <div className="stat-icon">
                <i className="fas fa-briefcase"></i>
              </div>
              <div className="stat-content">
                <h3>0</h3>
                <p>Career Matches</p>
                <span className="stat-change neutral">Coming soon</span>
              </div>
            </div>
            
            <div className="stat-card hover-lift">
              <div className="stat-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <div className="stat-content">
                <h3>0%</h3>
                <p>Progress</p>
                <span className="stat-change neutral">Start now</span>
              </div>
            </div>
          </div>
          
          <div className="empty-content">
            <div className="empty-illustration">
              <i className="fas fa-chart-bar"></i>
              <h3>Ready to Discover Your Career Path?</h3>
              <p>Take comprehensive assessments to unlock personalized career recommendations and track your progress.</p>
              <button className="cta-btn">Start Your First Assessment</button>
            </div>
            
            <div className="getting-started">
              <h4>Getting Started</h4>
              <div className="steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h5>Take Assessments</h5>
                    <p>Complete personality, skills, and interest evaluations</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h5>View Results</h5>
                    <p>Analyze your scores and performance metrics</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h5>Explore Careers</h5>
                    <p>Discover matching career paths and opportunities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="results-page">
      <div className="page-header">
        <h2>Assessment Results</h2>
        <p>Track your progress and view detailed analysis</p>
      </div>

      <div className="results-overview">
        <div className="results-stats-grid">
          <div className="stat-card hover-lift">
            <div className="stat-icon">
              <i className="fas fa-clipboard-check"></i>
            </div>
            <div className="stat-content">
              <h3>{results.length}</h3>
              <p>Assessments Completed</p>
              <span className="stat-change positive">Total completed</span>
            </div>
          </div>
          
          <div className="stat-card hover-lift">
            <div className="stat-icon">
              <i className="fas fa-trophy"></i>
            </div>
            <div className="stat-content">
              <h3>{Math.round(results.reduce((acc, r) => acc + r.score, 0) / results.length)}%</h3>
              <p>Average Score</p>
              <span className="stat-change positive">Above average</span>
            </div>
          </div>
          
          <div className="stat-card hover-lift">
            <div className="stat-icon">
              <i className="fas fa-briefcase"></i>
            </div>
            <div className="stat-content">
              <h3>{careerRecommendations.length}</h3>
              <p>Career Matches</p>
              <span className="stat-change positive">Personalized</span>
            </div>
          </div>
          
          <div className="stat-card hover-lift">
            <div className="stat-icon">
              <i className="fas fa-chart-line"></i>
            </div>
            <div className="stat-content">
              <h3>92%</h3>
              <p>Completion Rate</p>
              <span className="stat-change positive">Excellent</span>
            </div>
          </div>
        </div>
      </div>

      <div className="results-content">
        <div className="results-list">
          <h3>Recent Results</h3>
          {results.map(result => (
            <div 
              key={result.id} 
              className={`result-card ${selectedResult?.id === result.id ? 'selected' : ''}`}
              onClick={() => setSelectedResult(result)}
            >
              <div className="result-header">
                <h4>{result.type.charAt(0).toUpperCase() + result.type.slice(1)} Assessment</h4>
                <span className="result-date">
                  {new Date(result.completedAt).toLocaleDateString()}
                </span>
              </div>
              
              <div className="result-score">
                <div className="score-circle" style={{ borderColor: getScoreColor(result.score) }}>
                  <span className="score-value">{result.score}%</span>
                </div>
                <div className="score-details">
                  <p className="score-label" style={{ color: getScoreColor(result.score) }}>
                    {getScoreLabel(result.score)}
                  </p>
                  <p className="score-info">
                    {result.answers.filter(a => a.correct).length} of {result.answers.length} correct
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedResult && (
          <div className="result-details">
            <h3>Detailed Analysis</h3>
            <div className="analysis-content">
              <div className="performance-breakdown">
                <h4>Performance Breakdown</h4>
                <div className="breakdown-item">
                  <span>Accuracy</span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ 
                        width: `${selectedResult.score}%`,
                        backgroundColor: getScoreColor(selectedResult.score)
                      }}
                    ></div>
                  </div>
                  <span>{selectedResult.score}%</span>
                </div>
                
                <div className="breakdown-item">
                  <span>Time Efficiency</span>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ 
                        width: `${Math.max(20, 100 - (selectedResult.timeSpent / 3))}%`,
                        backgroundColor: '#2196F3'
                      }}
                    ></div>
                  </div>
                  <span>{Math.round(selectedResult.timeSpent / 60)} min</span>
                </div>
              </div>

              <div className="recommendations">
                <h4>Recommendations</h4>
                <ul>
                  <li>Focus on areas where you scored below 70%</li>
                  <li>Consider retaking the assessment in 3 months</li>
                  <li>Explore related career paths based on your strengths</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResultsPage;