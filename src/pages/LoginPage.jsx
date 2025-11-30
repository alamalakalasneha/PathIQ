import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Captcha from '../components/Captcha';
import '../captcha.css';

function LoginPage() {
  const [userType, setUserType] = useState('student');
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.username || !formData.password) {
      alert('Please fill in all fields');
      return;
    }

    if (!captchaVerified) {
      alert('Please verify the captcha first');
      return;
    }

    login({
      id: 1,
      username: formData.username,
      type: userType,
      name: userType === 'admin' ? 'Admin User' : 'Student User'
    });
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container">
      <div id="login-page" className="page active">
        <div className="welcome-section">
          <div className="logo">PATH IQ</div>
          <div className="tagline">Discover your ideal career path</div>
          <p>Take our comprehensive assessments to understand your personality, skills, and career preferences.</p>
          
          <ul className="features">
            <li>Personality Assessment</li>
            <li>Skills Evaluation</li>
            <li>Career Matching</li>
          </ul>
        </div>
        
        <div className="login-section">
          <h1>Welcome Back</h1>
          <p className="subtitle">Sign in to continue your career discovery journey</p>
          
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
              <label htmlFor="username">Username or Email</label>
              <input 
                type="text" 
                id="username" 
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Enter your username or email" 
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
                placeholder="Enter your password" 
                required 
              />
            </div>
            
            <Captcha onVerify={setCaptchaVerified} />
            
            <button type="submit" className="login-btn">Login</button>
          </form>
          
          <div className="forgot-password">
            <button type="button" className="link-btn">Forgot your password?</button>
          </div>
          
          <div className="signup-link">
            Don't have an account? <button type="button" className="link-btn" onClick={() => window.location.href = '/signup'}>Sign up here</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;