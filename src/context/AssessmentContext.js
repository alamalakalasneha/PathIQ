import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AssessmentContext = createContext();

const initialState = {
  assessments: [],
  currentAssessment: null,
  results: [],
  careerRecommendations: [],
  loading: false,
  error: null
};

function assessmentReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_ASSESSMENTS':
      return { ...state, assessments: action.payload, loading: false };
    case 'START_ASSESSMENT':
      return { ...state, currentAssessment: action.payload };
    case 'COMPLETE_ASSESSMENT':
      return {
        ...state,
        results: [...state.results, action.payload],
        currentAssessment: null,
        loading: false
      };
    case 'SET_CAREER_RECOMMENDATIONS':
      return { ...state, careerRecommendations: action.payload };
    case 'RESET_ASSESSMENT':
      return { ...state, currentAssessment: null, error: null };
    default:
      return state;
  }
}

export function AssessmentProvider({ children }) {
  const [state, dispatch] = useReducer(assessmentReducer, initialState);
  const [persistedResults, setPersistedResults] = useLocalStorage('assessmentResults', []);
  const [persistedRecommendations, setPersistedRecommendations] = useLocalStorage('careerRecommendations', []);

  useEffect(() => {
    if (state.results.length > 0) {
      setPersistedResults(state.results);
    }
  }, [state.results, setPersistedResults]);

  useEffect(() => {
    if (state.careerRecommendations.length > 0) {
      setPersistedRecommendations(state.careerRecommendations);
    }
  }, [state.careerRecommendations, setPersistedRecommendations]);

  useEffect(() => {
    dispatch({ type: 'SET_ASSESSMENTS', payload: persistedResults });
    dispatch({ type: 'SET_CAREER_RECOMMENDATIONS', payload: persistedRecommendations });
  }, [persistedResults, persistedRecommendations]);

  const startAssessment = (assessmentType) => {
    dispatch({ type: 'START_ASSESSMENT', payload: { type: assessmentType, startTime: Date.now() } });
  };

  const completeAssessment = (result) => {
    const completedResult = {
      ...result,
      id: Date.now(),
      completedAt: new Date().toISOString(),
      score: calculateScore(result.answers)
    };
    dispatch({ type: 'COMPLETE_ASSESSMENT', payload: completedResult });
    generateCareerRecommendations(completedResult);
  };

  const calculateScore = (answers) => {
    return Math.round((answers.filter(a => a.correct).length / answers.length) * 100);
  };

  const generateCareerRecommendations = (result) => {
    const recommendations = getCareerRecommendations(result);
    dispatch({ type: 'SET_CAREER_RECOMMENDATIONS', payload: recommendations });
  };

  const getCareerRecommendations = (result) => {
    const careerMap = {
      personality: [
        { name: 'Software Developer', match: 92, description: 'Design, develop, and maintain software applications using various programming languages and frameworks' },
        { name: 'Data Scientist', match: 89, description: 'Analyze complex data sets to extract insights and support business decision-making processes' },
        { name: 'DevOps Engineer', match: 85, description: 'Bridge development and operations teams to streamline software deployment and infrastructure' },
        { name: 'Cloud Architect', match: 82, description: 'Design and implement cloud computing strategies and infrastructure solutions' }
      ],
      skills: [
        { name: 'Full Stack Developer', match: 94, description: 'Develop both front-end and back-end components of web applications' },
        { name: 'Cybersecurity Analyst', match: 88, description: 'Protect organizations from digital threats and security breaches' },
        { name: 'AI/ML Engineer', match: 86, description: 'Develop artificial intelligence and machine learning solutions' },
        { name: 'Mobile App Developer', match: 83, description: 'Create applications for mobile devices and platforms' }
      ],
      interests: [
        { name: 'Product Manager', match: 91, description: 'Guide product development from conception to launch and beyond' },
        { name: 'Tech Lead', match: 87, description: 'Lead technical teams and make architectural decisions' },
        { name: 'Systems Administrator', match: 84, description: 'Manage and maintain computer systems and networks' },
        { name: 'Database Administrator', match: 80, description: 'Design, implement, and maintain database systems' }
      ],
      values: [
        { name: 'Software Architect', match: 93, description: 'Design high-level software system structures and technical standards' },
        { name: 'QA Engineer', match: 88, description: 'Ensure software quality through testing and quality assurance processes' },
        { name: 'Site Reliability Engineer', match: 85, description: 'Ensure system reliability, scalability, and performance' },
        { name: 'Blockchain Developer', match: 82, description: 'Develop decentralized applications and blockchain solutions' }
      ]
    };
    return careerMap[result.type] || careerMap.personality;
  };

  const value = {
    ...state,
    startAssessment,
    completeAssessment,
    resetAssessment: () => dispatch({ type: 'RESET_ASSESSMENT' }),
    setLoading: (loading) => dispatch({ type: 'SET_LOADING', payload: loading }),
    setError: (error) => dispatch({ type: 'SET_ERROR', payload: error })
  };

  return (
    <AssessmentContext.Provider value={value}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return context;
}