import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type NeoColor = 'yellow' | 'pink' | 'blue' | 'green' | 'purple' | 'white' | 'offwhite';

interface NeoCardProps {
  children: React.ReactNode;
  className?: string;
  color?: NeoColor;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const NeoCard: React.FC<NeoCardProps> = ({ 
  children, 
  className, 
  color = 'white', 
  onClick,
  hoverEffect = true
}) => {
  const bgColors = {
    yellow: 'bg-neo-yellow',
    pink: 'bg-neo-pink',
    blue: 'bg-neo-blue',
    green: 'bg-neo-green',
    purple: 'bg-neo-purple',
    white: 'bg-white',
    offwhite: 'bg-neo-offwhite'
  };

  return (
    <div 
      onClick={onClick}
      className={cn(
        `border-3 border-black relative overflow-hidden transition-all duration-200 ${bgColors[color]}`,
        hoverEffect ? 'shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo-hover' : 'shadow-neo-sm',
        onClick && 'cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
        className
      )}
    >
      {children}
    </div>
  );
};

export const NeoButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  className?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}> = ({ children, onClick, variant = 'primary', className, disabled, size = 'md', icon }) => {
  
  const variants = {
    primary: 'bg-black text-white hover:bg-gray-800',
    secondary: 'bg-white text-black hover:bg-gray-50',
    danger: 'bg-neo-pink text-black hover:brightness-110',
    success: 'bg-neo-green text-black hover:brightness-110'
  };

  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex items-center justify-center gap-2 border-3 border-black font-bold shadow-neo transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-x-0 disabled:active:translate-y-0 disabled:active:shadow-neo',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};

export const NeoInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => {
  return (
    <input
      className={cn(
        "w-full border-3 border-black bg-white p-3 font-medium outline-none shadow-neo-sm focus:shadow-neo focus:translate-x-[-1px] focus:translate-y-[-1px] transition-all placeholder:text-gray-500",
        className
      )}
      {...props}
    />
  );
};

export const NeoTextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({ className, ...props }) => {
  return (
    <textarea
      className={cn(
        "w-full border-3 border-black bg-white p-3 font-medium outline-none shadow-neo-sm focus:shadow-neo focus:translate-x-[-1px] focus:translate-y-[-1px] transition-all placeholder:text-gray-500",
        className
      )}
      {...props}
    />
  );
};

export const NeoBadge: React.FC<{ 
  children: React.ReactNode; 
  color?: NeoColor;
  className?: string; 
}> = ({ children, color = 'blue', className }) => {
  const colors = {
    yellow: 'bg-neo-yellow',
    pink: 'bg-neo-pink',
    blue: 'bg-neo-blue',
    green: 'bg-neo-green',
    purple: 'bg-neo-purple',
    white: 'bg-white',
    offwhite: 'bg-gray-200'
  };
  return (
      <span className={cn(
        `inline-flex items-center border-2 border-black px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${colors[color]} shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`,
        className
      )}>
          {children}
      </span>
  )
}