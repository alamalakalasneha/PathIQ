import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Captcha from '../components/Captcha';
import '../captcha.css';

function SignupPage() {
  const [userType, setUserType] = useState('student');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [showLogin, setShowLogin] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const { signup } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.username || !formData.password) {
      alert('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    if (!captchaVerified) {
      alert('Please verify the captcha first');
      return;
    }

    signup({
      id: Date.now(),
      username: formData.username,
      email: formData.email,
      fullName: formData.fullName,
      type: userType,
      name: formData.fullName
    });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (showLogin) {
    const LoginPage = require('./LoginPage').default;
    return <LoginPage />;
  }

  return (
    <div className="container">
      <div id="signup-page" className="page active">
        <div className="welcome-section">
          <div className="logo">PATH IQ</div>
          <div className="tagline">Start your career journey</div>
          <p>Join thousands of students discovering their ideal career paths through our comprehensive assessments.</p>
          
          <ul className="features">
            <li>Personality Assessment</li>
            <li>Skills Evaluation</li>
            <li>Career Matching</li>
            <li>Progress Tracking</li>
          </ul>
        </div>
        
        <div className="login-section">
          <h1>Create Account</h1>
          <p className="subtitle">Sign up to begin your career discovery journey</p>
          
          <div className="user-type">
            <div 
              className={`user-type-option ${userType === 'student' ? 'active' : ''}`}
              onClick={() => setUserType('student')}
            >
              Student
            </div>
            <div 
              className={`user-type-option ${userType === 'admin' ? 'active' : ''}`}
              onClick={() => setUserType('admin')}
            >
              Admin
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input 
                type="text" 
                id="fullName" 
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name" 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email address" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input 
                type="text" 
                id="username" 
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Choose a username" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Create a password (min 6 characters)" 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input 
                type="password" 
                id="confirmPassword" 
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm your password" 
                required 
              />
            </div>
            
            <Captcha onVerify={setCaptchaVerified} />
            
            <button type="submit" className="login-btn">Create Account</button>
          </form>
          
          <div className="signup-link">
            Already have an account? <button type="button" className="link-btn" onClick={() => setShowLogin(true)}>Sign in here</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;