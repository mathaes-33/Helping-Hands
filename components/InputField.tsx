
import React from 'react';

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  Icon?: React.FC<{ className?: string }>;
  min?: string;
  error?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, name, type = 'text', value, onChange, onBlur, placeholder, required = false, Icon, min, error }) => {
  return (
    <div className="w-full">
      <label htmlFor={name} className="block text-sm font-semibold text-slate-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-slate-400" />
        </div>}
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          min={min}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full p-3 ${Icon ? 'pl-10' : ''} border rounded-lg shadow-sm transition ${
            error 
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
              : 'border-slate-300 focus:ring-emerald-500 focus:border-emerald-500'
          }`}
        />
      </div>
      {error && <p id={`${name}-error`} className="mt-1 text-sm text-red-600" aria-live="polite">{error}</p>}
    </div>
  );
};

export default InputField;
