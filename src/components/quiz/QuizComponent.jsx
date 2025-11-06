import React, { useState, useEffect } from 'react';
import { careerAPI } from '../../services/api';
import { useAssessment } from '../../context/AssessmentContext';
import LoadingSpinner from '../ui/LoadingSpinner';

function QuizComponent({ quizType, onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const { completeAssessment } = useAssessment();

  useEffect(() => {
    loadQuestions();
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      const data = await careerAPI.getQuizQuestions(quizType);
      setQuestions(data);
      setAnswers(new Array(data.length).fill(null));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (answerIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = {
      questionId: questions[currentQuestion].id,
      answer: answerIndex,
      correct: answerIndex === questions[currentQuestion].correctAnswer
    };
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmit();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    const result = {
      type: quizType,
      answers: answers.filter(a => a !== null),
      totalQuestions: questions.length,
      timeSpent: 300 - timeLeft
    };
    completeAssessment(result);
    onComplete(result);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">Error: {error}</div>;
  if (questions.length === 0) return <div>No questions available</div>;

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="quiz-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <span>Question {currentQuestion + 1} of {questions.length}</span>
        </div>
        <div className="quiz-timer">
          Time Left: {formatTime(timeLeft)}
        </div>
      </div>

      <div className="quiz-content">
        <h3 className="question-text">{questions[currentQuestion].question}</h3>
        
        <div className="options-container">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${answers[currentQuestion]?.answer === index ? 'selected' : ''}`}
              onClick={() => handleAnswer(index)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="quiz-navigation">
        <button 
          onClick={prevQuestion} 
          disabled={currentQuestion === 0}
          className="nav-btn prev-btn"
        >
          Previous
        </button>
        
        <button 
          onClick={nextQuestion}
          disabled={!answers[currentQuestion]}
          className="nav-btn next-btn"
        >
          {currentQuestion === questions.length - 1 ? 'Submit' : 'Next'}
        </button>
      </div>
    </div>
  );
}

export default QuizComponent;