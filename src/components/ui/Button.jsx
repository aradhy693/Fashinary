// src/components/ui/Button.jsx
'use client';

const Button = ({ 
  children, 
  onClick, 
  disabled = false, 
  className = '',
  variant = 'primary',
  isLoading = false
}) => {
  const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center';
  
  const variants = {
    primary: 'bg-purple-600 text-white hover:bg-purple-700',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    danger: 'bg-red-600 text-white hover:bg-red-700'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {isLoading ? (
        <div className="flex items-center">
          <span className="animate-spin mr-2">🌀</span>
          Loading...
        </div>
      ) : children}
    </button>
  );
};

export default Button;