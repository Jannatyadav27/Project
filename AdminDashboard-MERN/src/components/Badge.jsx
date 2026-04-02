import React from 'react'

const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'text-gray-800',
    secondary: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800'
  };

  return (
    <span className={`${variants[variant]} text-sm px-2 py-1 rounded-lg border border-gray-300`}>
      {children}
    </span>
  );
};

export default Badge

