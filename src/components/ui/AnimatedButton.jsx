import React from 'react';

function AnimatedButton({ children, onClick, variant = 'primary', size = 'medium', disabled = false, className = '' }) {
  const baseClasses = 'animated-btn';
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    success: 'btn-success',
    danger: 'btn-danger'
  };
  const sizeClasses = {
    small: 'btn-small',
    medium: 'btn-medium',
    large: 'btn-large'
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <button 
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="btn-content">{children}</span>
      <div className="btn-ripple"></div>
    </button>
  );
}

export default AnimatedButton;