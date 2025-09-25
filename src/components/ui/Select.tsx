'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}

const Select: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  label,
  placeholder = 'Select an option',
  error,
  fullWidth = false,
  disabled = false,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);
  const selectedOption = options.find(option => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleSelect = (option: SelectOption) => {
    onChange(option.value);
    setIsOpen(false);
  };

  return (
    <div className={`mb-4 ${fullWidth ? 'w-full' : 'w-64'} ${className}`}>
      {label && (
        <label className="block text-navy-800 font-medium mb-1">
          {label}
        </label>
      )}
      <div 
        ref={selectRef}
        className={`relative ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <div
          onClick={toggleDropdown}
          className={`
            flex items-center justify-between px-4 py-2 border rounded-md
            ${error ? 'border-red-500' : 'border-navy-300'}
            ${isOpen ? 'ring-2 ring-gold-500 border-transparent' : ''}
            bg-white hover:bg-gray-50 transition-colors
            ${disabled ? 'bg-gray-100' : ''}
          `}
        >
          <span className={`${!selectedOption ? 'text-gray-400' : 'text-navy-800'}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown 
            className={`w-4 h-4 text-navy-500 transition-transform ${isOpen ? 'transform rotate-180' : ''}`} 
          />
        </div>
        
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-navy-200 rounded-md shadow-lg max-h-60 overflow-auto">
            {options.map((option) => (
              <div
                key={option.value}
                onClick={() => handleSelect(option)}
                className={`
                  px-4 py-2 cursor-pointer hover:bg-navy-50
                  ${option.value === value ? 'bg-navy-100 text-navy-800' : 'text-navy-700'}
                `}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Select;