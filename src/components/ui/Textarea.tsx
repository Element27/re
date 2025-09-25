'use client';

import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  fullWidth = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`mb-4 ${fullWidth ? 'w-full' : 'w-64'}`}>
      {label && (
        <label className="block text-navy-800 font-medium mb-1">
          {label}
        </label>
      )}
      <textarea
        className={`
          w-full px-4 py-2 border rounded-md
          ${error ? 'border-red-500' : 'border-navy-300'}
          focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent
          bg-white text-navy-800 placeholder-gray-400
          transition-colors duration-200
          resize-y min-h-[100px]
          ${props.disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : ''}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Textarea;