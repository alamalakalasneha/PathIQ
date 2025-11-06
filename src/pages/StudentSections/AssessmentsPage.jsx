import React, { useState } from 'react';
import { useAssessment } from '../../context/AssessmentContext';
import QuizComponent from '../../components/quiz/QuizComponent';
import Modal from '../../components/ui/Modal';

function AssessmentsPage() {
  const { startAssessment } = useAssessment();
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);

  const assessmentTypes = [
    {
      id: 'personality',
      title: 'Personality Assessment',
      description: 'Discover your personality traits and how they align with different career paths.',
      duration: '15-20 minutes',
      questions: 25,
      icon: 'fas fa-user-circle',
      color: '#6a11cb'
    },
    {
      id: 'skills',
      title: 'Skills Evaluation',
      description: 'Assess your current skills and identify areas for development.',
      duration: '10-15 minutes',
      questions: 20,
      icon: 'fas fa-cogs',
      color: '#2575fc'
    },
    {
      id: 'interests',
      title: 'Interest Inventory',
      description: 'Explore your interests and find careers that match your passions.',
      duration: '12-18 minutes',
      questions: 30,
      icon: 'fas fa-heart',
      color: '#00d2ff'
    },
    {
      id: 'values',
      title: 'Work Values Assessment',
      description: 'Identify what matters most to you in a work environment.',
      duration: '8-12 minutes',
      questions: 15,
      icon: 'fas fa-balance-scale',
      color: '#ff6b6b'
    }
  ];

  const handleStartAssessment = (assessment) => {
    setSelectedAssessment(assessment);
    setShowQuiz(true);
    startAssessment(assessment.id);
  };

  const handleQuizComplete = (result) => {
    setShowQuiz(false);
    setSelectedAssessment(null);
  };

  return (
    <div className="assessments-page">
      <div className="page-header">
        <h2>Career Assessments</h2>
        <p>Take comprehensive assessments to discover your ideal career path</p>
      </div>

      <div className="assessments-grid">
        {assessmentTypes.map((assessment, index) => (
          <div key={assessment.id} className="assessment-card stagger-item hover-lift">
            <div className="assessment-icon" style={{ backgroundColor: assessment.color }}>
              <i className={assessment.icon}></i>
            </div>
            
            <div className="assessment-content">
              <h3>{assessment.title}</h3>
              <p>{assessment.description}</p>
              
              <div className="assessment-meta">
                <div className="meta-item">
                  <i className="fas fa-clock"></i>
                  <span>{assessment.duration}</span>
                </div>
                <div className="meta-item">
                  <i className="fas fa-question-circle"></i>
                  <span>{assessment.questions} questions</span>
                </div>
              </div>
              
              <button 
                className="start-assessment-btn"
                onClick={() => handleStartAssessment(assessment)}
                style={{ backgroundColor: assessment.color }}
              >
                Start Assessment
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="assessment-tips">
        <h3>Assessment Tips</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <i className="fas fa-lightbulb"></i>
            <h4>Be Honest</h4>
            <p>Answer questions truthfully for the most accurate results</p>
          </div>
          <div className="tip-card">
            <i className="fas fa-clock"></i>
            <h4>Take Your Time</h4>
            <p>There's no rush - think carefully about each question</p>
          </div>
          <div className="tip-card">
            <i className="fas fa-refresh"></i>
            <h4>Retake Anytime</h4>
            <p>You can retake assessments as you grow and change</p>
          </div>
        </div>
      </div>

      <Modal 
        isOpen={showQuiz} 
        onClose={() => setShowQuiz(false)}
        title={selectedAssessment?.title}
        size="large"
      >
        {selectedAssessment && (
          <QuizComponent 
            quizType={selectedAssessment.id}
            onComplete={handleQuizComplete}
          />
        )}
      </Modal>
    </div>
  );
}

export default AssessmentsPage;