import React from 'react';

const ContributorInfo = () => {
  const contributors = [
    {
      id: 1,
      name: "Developer 1",
      role: "Frontend Architecture & Authentication",
      contribution: "35%",
      components: ["LoginPage", "SignupPage", "AuthContext", "App Routing"],
      skills: ["React Context", "Authentication", "Form Validation", "Protected Routes"],
      commits: 45,
      linesOfCode: 2500
    },
    {
      id: 2,
      name: "Developer 2", 
      role: "Assessment System & Quiz Engine",
      contribution: "30%",
      components: ["Quiz Components", "AssessmentContext", "Student Sections"],
      skills: ["useReducer", "Custom Hooks", "Timer Logic", "Scoring Algorithms"],
      commits: 38,
      linesOfCode: 2200
    },
    {
      id: 3,
      name: "Developer 3",
      role: "Dashboard & Data Visualization", 
      contribution: "25%",
      components: ["StudentDashboard", "AdminDashboard", "Overview Page"],
      skills: ["Data Visualization", "Responsive Design", "CSS Grid", "Performance"],
      commits: 32,
      linesOfCode: 1800
    },
    {
      id: 4,
      name: "Developer 4",
      role: "Career System & Resources",
      contribution: "10%", 
      components: ["Career Components", "Resource Library", "Export System"],
      skills: ["API Integration", "Matching Algorithms", "File Export", "Search"],
      commits: 15,
      linesOfCode: 800
    }
  ];

  return (
    <div className="contributor-info">
      <h2>Individual Contributions</h2>
      <div className="contributors-grid">
        {contributors.map(contributor => (
          <div key={contributor.id} className="contributor-card">
            <div className="contributor-header">
              <h3>{contributor.name}</h3>
              <span className="contribution-percentage">{contributor.contribution}</span>
            </div>
            <p className="role">{contributor.role}</p>
            
            <div className="stats">
              <div className="stat">
                <span className="label">Commits:</span>
                <span className="value">{contributor.commits}</span>
              </div>
              <div className="stat">
                <span className="label">Lines of Code:</span>
                <span className="value">{contributor.linesOfCode.toLocaleString()}</span>
              </div>
            </div>

            <div className="components-section">
              <h4>Components Developed:</h4>
              <ul>
                {contributor.components.map((component, index) => (
                  <li key={index}>{component}</li>
                ))}
              </ul>
            </div>

            <div className="skills-section">
              <h4>Technical Skills:</h4>
              <div className="skills-tags">
                {contributor.skills.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContributorInfo;