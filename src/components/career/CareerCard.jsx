import React, { useState } from 'react';

function CareerCard({ career, onSelect }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="career-card" onClick={() => setIsExpanded(!isExpanded)}>
      <div className="career-header">
        <h3 className="career-title">{career.name || career.title}</h3>
        <div className="career-match">
          <span className="match-percentage">{career.match}%</span>
          <span className="match-label">Match</span>
        </div>
      </div>
      
      <p className="career-description">{career.description}</p>
      
      {isExpanded && (
        <div className="career-details">
          <div className="career-stats">
            <div className="stat">
              <span className="stat-label">Avg Salary</span>
              <span className="stat-value">{career.salary || '$65,000'}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Growth Rate</span>
              <span className="stat-value">{career.growth || '8%'}</span>
            </div>
          </div>
          
          <div className="career-skills">
            <h4>Required Skills:</h4>
            <div className="skills-list">
              {(career.skills || ['Communication', 'Problem Solving']).map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
          
          <button 
            className="explore-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(career);
            }}
          >
            Explore Career Path
          </button>
        </div>
      )}
    </div>
  );
}

export default CareerCard;







