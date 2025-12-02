import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-sm transform active:scale-95";
  
  const variants = {
    primary: "bg-bento-teal text-white hover:bg-[#00858e] hover:shadow-lg",
    secondary: "bg-bento-blue text-white hover:bg-[#0a1e33] hover:shadow-lg",
    outline: "border-2 border-bento-teal text-bento-teal hover:bg-bento-teal hover:text-white",
    ghost: "bg-transparent text-bento-blue hover:bg-stone-100"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};