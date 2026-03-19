import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
}

export default function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const base = "px-6 py-2 rounded-lg font-medium transition-all active:scale-95";
  const variants = {
    primary: "bg-[#908f8d] text-[#272725] hover:brightness-110 shadow-lg",
    ghost: "bg-transparent border border-[#333] text-[#888] hover:border-[#555]"
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}