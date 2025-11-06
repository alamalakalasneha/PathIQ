import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const careerAPI = {
  getCareerData: async () => {
    try {
      const response = await api.get('/posts');
      const careerData = [
        {
          id: 1,
          title: 'Software Developer',
          description: 'Design, develop, and maintain software applications using various programming languages and frameworks.',
          salary: '$95,000',
          growth: '22%',
          skills: ['JavaScript', 'React', 'Node.js', 'Git']
        },
        {
          id: 2,
          title: 'Data Scientist',
          description: 'Analyze complex data sets to extract insights and support business decision-making processes.',
          salary: '$110,000',
          growth: '35%',
          skills: ['Python', 'Machine Learning', 'SQL', 'Statistics']
        },
        {
          id: 3,
          title: 'DevOps Engineer',
          description: 'Bridge development and operations teams to streamline software deployment and infrastructure.',
          salary: '$105,000',
          growth: '28%',
          skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
        },
        {
          id: 4,
          title: 'Cloud Architect',
          description: 'Design and implement cloud computing strategies and infrastructure solutions.',
          salary: '$130,000',
          growth: '30%',
          skills: ['AWS', 'Azure', 'Architecture', 'Security']
        },
        {
          id: 5,
          title: 'Full Stack Developer',
          description: 'Develop both front-end and back-end components of web applications.',
          salary: '$90,000',
          growth: '25%',
          skills: ['React', 'Node.js', 'MongoDB', 'APIs']
        },
        {
          id: 6,
          title: 'Cybersecurity Analyst',
          description: 'Protect organizations from digital threats and security breaches.',
          salary: '$98,000',
          growth: '32%',
          skills: ['Security', 'Penetration Testing', 'Risk Assessment', 'Compliance']
        },
        {
          id: 7,
          title: 'AI/ML Engineer',
          description: 'Develop artificial intelligence and machine learning solutions.',
          salary: '$125,000',
          growth: '40%',
          skills: ['TensorFlow', 'PyTorch', 'Deep Learning', 'NLP']
        },
        {
          id: 8,
          title: 'Mobile App Developer',
          description: 'Create applications for mobile devices and platforms.',
          salary: '$88,000',
          growth: '20%',
          skills: ['React Native', 'Flutter', 'iOS', 'Android']
        },
        {
          id: 9,
          title: 'Product Manager',
          description: 'Guide product development from conception to launch and beyond.',
          salary: '$115,000',
          growth: '18%',
          skills: ['Strategy', 'Analytics', 'User Research', 'Agile']
        },
        {
          id: 10,
          title: 'Blockchain Developer',
          description: 'Develop decentralized applications and blockchain solutions.',
          salary: '$120,000',
          growth: '45%',
          skills: ['Solidity', 'Web3', 'Smart Contracts', 'Ethereum']
        }
      ];
      
      return careerData;
    } catch (error) {
      throw new Error('Failed to fetch career data');
    }
  },

  getQuizQuestions: async (category) => {
    try {
      const questionSets = {
        personality: [
          'I enjoy working in teams and collaborating with others',
          'I prefer to work independently and make my own decisions',
          'I am comfortable taking leadership roles in group projects',
          'I enjoy analyzing complex problems and finding solutions',
          'I am energized by meeting new people and networking'
        ],
        skills: [
          'I am proficient in using computer software and technology',
          'I have strong written and verbal communication skills',
          'I am good at managing my time and meeting deadlines',
          'I can effectively present ideas to groups of people',
          'I am skilled at organizing and planning projects'
        ],
        interests: [
          'I enjoy helping others solve their problems',
          'I am interested in creative and artistic activities',
          'I like working with numbers and data analysis',
          'I enjoy learning about science and technology',
          'I am passionate about business and entrepreneurship'
        ],
        values: [
          'Work-life balance is very important to me',
          'I value job security and stable employment',
          'Making a positive impact on society matters to me',
          'I am motivated by financial success and rewards',
          'I prefer flexible work arrangements and autonomy'
        ]
      };
      
      const questions = questionSets[category] || questionSets.personality;
      
      return questions.map((question, index) => ({
        id: index + 1,
        question: question,
        options: [
          'Strongly Agree',
          'Agree', 
          'Neutral',
          'Disagree',
          'Strongly Disagree'
        ],
        category: category,
        correctAnswer: Math.floor(Math.random() * 5)
      }));
    } catch (error) {
      throw new Error('Failed to fetch quiz questions');
    }
  },

  submitAssessment: async (assessmentData) => {
    try {
      const response = await api.post('/posts', assessmentData);
      return {
        id: response.data.id,
        score: Math.floor(Math.random() * 40) + 60,
        recommendations: [
          'Software Developer',
          'Data Analyst', 
          'Project Manager'
        ]
      };
    } catch (error) {
      throw new Error('Failed to submit assessment');
    }
  }
};

export default api;