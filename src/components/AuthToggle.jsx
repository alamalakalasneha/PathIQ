import React, { useState } from 'react';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';

function AuthToggle() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-container">
      {isLogin ? (
        <LoginPage onToggleAuth={() => setIsLogin(false)} />
      ) : (
        <SignupPage onToggleAuth={() => setIsLogin(true)} />
      )}
    </div>
  );
}

export default AuthToggle;