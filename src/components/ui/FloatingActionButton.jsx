import React from 'react';

function FloatingActionButton({ onClick, icon = 'fas fa-plus', tooltip = 'Quick Action' }) {
  return (
    <button 
      className="fab hover-glow" 
      onClick={onClick}
      title={tooltip}
    >
      <i className={icon}></i>
    </button>
  );
}

export default FloatingActionButton;