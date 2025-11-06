import React from 'react';

function Overview() {
  return (
    <div className="dashboard-section" id="overview">
      <h2 className="section-title">Dashboard Overview</h2>
      <p>Welcome back! Here's your progress and upcoming assessments.</p>
      
      <div className="cards-container">
        <div className="card assessment-card">
          <h3>Personality Assessment</h3>
          <p>Discover your personality traits and how they align with different careers.</p>
          <div className="progress-bar">
            <div className="progress" style={{width: '65%'}}></div>
          </div>
          <p>65% completed</p>
          <button className="btn">Continue Assessment</button>
        </div>
        
        <div className="card assessment-card">
          <h3>Skills Evaluation</h3>
          <p>Evaluate your technical and soft skills to identify strengths.</p>
          <div className="progress-bar">
            <div className="progress" style={{width: '30%'}}></div>
          </div>
          <p>30% completed</p>
          <button className="btn">Start Evaluation</button>
        </div>
        
        <div className="card career-card">
          <h3>Career Matches</h3>
          <p>Based on your preliminary results, we've found 5 career matches for you.</p>
          <button className="btn">View Matches</button>
        </div>
      </div>
    </div>
  );
}

export default Overview;