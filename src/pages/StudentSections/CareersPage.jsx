import React, { useState, useEffect } from 'react';
import { useAssessment } from '../../context/AssessmentContext';
import { careerAPI } from '../../services/api';
import CareerCard from '../../components/career/CareerCard';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import Modal from '../../components/ui/Modal';

function CareersPage() {
  const { careerRecommendations } = useAssessment();
  const [allCareers, setAllCareers] = useState([]);
  const [filteredCareers, setFilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [showCareerModal, setShowCareerModal] = useState(false);
  const [filters, setFilters] = useState({
    salaryRange: 'all',
    industry: 'all',
    experience: 'all'
  });

  useEffect(() => {
    loadCareers();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [allCareers, filters]);

  const loadCareers = async () => {
    try {
      setLoading(true);
      const data = await careerAPI.getCareerData();
      const enhancedCareers = data.map(career => ({
        ...career,
        match: Math.floor(Math.random() * 40) + 60,
        industry: ['Technology', 'Healthcare', 'Finance', 'Education'][Math.floor(Math.random() * 4)],
        experience: ['Entry Level', 'Mid Level', 'Senior Level'][Math.floor(Math.random() * 3)]
      }));
      setAllCareers([...careerRecommendations, ...enhancedCareers]);
    } catch (error) {
      console.error('Failed to load careers:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...allCareers];

    if (filters.salaryRange !== 'all') {
      const [min, max] = filters.salaryRange.split('-').map(Number);
      filtered = filtered.filter(career => {
        const salary = parseInt(career.salary?.replace(/[$,]/g, '') || '50000');
        return salary >= min && (max ? salary <= max : true);
      });
    }

    if (filters.industry !== 'all') {
      filtered = filtered.filter(career => career.industry === filters.industry);
    }

    if (filters.experience !== 'all') {
      filtered = filtered.filter(career => career.experience === filters.experience);
    }

    setFilteredCareers(filtered.sort((a, b) => b.match - a.match));
  };

  const handleCareerSelect = (career) => {
    setSelectedCareer(career);
    setShowCareerModal(true);
  };

  if (loading) return <LoadingSpinner message="Loading career opportunities..." />;

  return (
    <div className="careers-page">
      <div className="page-header">
        <h2>Career Opportunities</h2>
        <p>Explore careers matched to your assessment results</p>
      </div>

      <div className="careers-filters">
        <div className="filter-group">
          <label>Salary Range</label>
          <select 
            value={filters.salaryRange} 
            onChange={(e) => setFilters({...filters, salaryRange: e.target.value})}
          >
            <option value="all">All Ranges</option>
            <option value="30000-50000">$30K - $50K</option>
            <option value="50000-70000">$50K - $70K</option>
            <option value="70000-100000">$70K - $100K</option>
            <option value="100000">$100K+</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Industry</label>
          <select 
            value={filters.industry} 
            onChange={(e) => setFilters({...filters, industry: e.target.value})}
          >
            <option value="all">All Industries</option>
            <option value="Technology">Technology</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Finance">Finance</option>
            <option value="Education">Education</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Experience Level</label>
          <select 
            value={filters.experience} 
            onChange={(e) => setFilters({...filters, experience: e.target.value})}
          >
            <option value="all">All Levels</option>
            <option value="Entry Level">Entry Level</option>
            <option value="Mid Level">Mid Level</option>
            <option value="Senior Level">Senior Level</option>
          </select>
        </div>
      </div>

      <div className="careers-content">
        {careerRecommendations.length > 0 && (
          <div className="recommended-section">
            <h3>
              <i className="fas fa-star"></i>
              Recommended for You
            </h3>
            <div className="careers-grid">
              {careerRecommendations.slice(0, 3).map(career => (
                <CareerCard 
                  key={career.name} 
                  career={career} 
                  onSelect={handleCareerSelect}
                />
              ))}
            </div>
          </div>
        )}

        <div className="all-careers-section">
          <h3>All Career Options ({filteredCareers.length})</h3>
          <div className="careers-grid">
            {filteredCareers.map(career => (
              <CareerCard 
                key={career.id || career.name} 
                career={career} 
                onSelect={handleCareerSelect}
              />
            ))}
          </div>
        </div>
      </div>

      <Modal 
        isOpen={showCareerModal} 
        onClose={() => setShowCareerModal(false)}
        title={selectedCareer?.name || selectedCareer?.title}
        size="large"
      >
        {selectedCareer && (
          <div className="career-modal-content">
            <div className="career-overview">
              <div className="career-match-large">
                <span className="match-percentage">{selectedCareer.match}%</span>
                <span className="match-label">Match Score</span>
              </div>
              <div className="career-info">
                <p>{selectedCareer.description}</p>
                <div className="career-highlights">
                  <div className="highlight">
                    <i className="fas fa-dollar-sign"></i>
                    <span>Salary: {selectedCareer.salary}</span>
                  </div>
                  <div className="highlight">
                    <i className="fas fa-chart-line"></i>
                    <span>Growth: {selectedCareer.growth}</span>
                  </div>
                  <div className="highlight">
                    <i className="fas fa-building"></i>
                    <span>Industry: {selectedCareer.industry}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="career-details-tabs">
              <div className="tab-content">
                <h4>Job Responsibilities</h4>
                <ul>
                  <li>Analyze and solve complex problems</li>
                  <li>Collaborate with cross-functional teams</li>
                  <li>Develop and implement solutions</li>
                  <li>Communicate findings to stakeholders</li>
                </ul>
                
                <h4>Required Skills</h4>
                <div className="skills-grid">
                  {(selectedCareer.skills || ['Communication', 'Problem Solving', 'Leadership']).map((skill, index) => (
                    <span key={index} className="skill-badge">{skill}</span>
                  ))}
                </div>
                
                <h4>Career Path</h4>
                <div className="career-path">
                  <div className="path-step">Entry Level → Mid Level → Senior Level → Leadership</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default CareersPage;