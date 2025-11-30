import React, { useState, useEffect } from 'react';

function Captcha({ onVerify }) {
  const [captchaText, setCaptchaText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(result);
    setUserInput('');
    setIsVerified(false);
    onVerify(false);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleVerify = () => {
    if (userInput === captchaText) {
      setIsVerified(true);
      onVerify(true);
    } else {
      alert('Captcha verification failed. Please try again.');
      generateCaptcha();
    }
  };

  return (
    <div className="captcha-container">
      <div className="captcha-display">
        <span className="captcha-text">{captchaText}</span>
        <button type="button" onClick={generateCaptcha} className="refresh-btn">
          🔄
        </button>
      </div>
      <input
        type="text"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="Enter captcha"
        className="captcha-input"
        disabled={isVerified}
      />
      <button 
        type="button" 
        onClick={handleVerify}
        className="verify-btn"
        disabled={isVerified}
      >
        {isVerified ? '✓ Verified' : 'Verify'}
      </button>
    </div>
  );
}

export default Captcha;