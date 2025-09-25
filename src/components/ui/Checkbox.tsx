'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps {
  id: string;
  label?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  id,
  label,
  checked,
  onChange,
  disabled = false,
  className = '',
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className="relative flex items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          className="sr-only"
        />
        <div
          className={`
            w-5 h-5 border rounded flex items-center justify-center
            ${checked ? 'bg-navy-800 border-navy-800' : 'bg-white border-gray-300'}
            ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}
            transition-colors duration-200
          `}
        >
          {checked && <Check className="w-3.5 h-3.5 text-white" />}
        </div>
      </div>
      {label && (
        <label
          htmlFor={id}
          className={`ml-2 text-sm ${disabled ? 'text-gray-400' : 'text-navy-800'} ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
        >
          {label}
        </label>
      )}
    </div>
  );
};

export default Checkbox;