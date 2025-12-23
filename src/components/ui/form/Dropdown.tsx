import React from 'react';

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  id: string;
  label: string;
  options: DropdownOption[];
  containerClassName?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLSelectElement>) => void;
  error?: string;
  touched?: boolean;
  placeholder?: string;
}

export default function Dropdown({
  id,
  label,
  options,
  containerClassName,
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder = "Select an option",
  ...props
}: DropdownProps) {
  return (
    <div className={containerClassName}>
      <label htmlFor={id} className="text-small text-text-primary font-medium mb-2 block">
        {label}
      </label>
      <select
        id={id}
        value={value || ''}
        onChange={onChange}
        onBlur={onBlur}
        className={`
          w-full h-12 px-3 py-3 
          bg-background border border-gray-200 
          rounded-lg 
          text-base font-normal
          focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
          transition-all duration-200
          appearance-none
          cursor-pointer
          ${error && touched ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
        `}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
          backgroundPosition: 'right 12px center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '16px 16px',
          paddingRight: '40px'
        }}
        {...props}
      >
        <option value="" disabled className="text-gray-200">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && touched && (
        <div className="text-red-500 text-xs mt-2 font-medium">{error}</div>
      )}
    </div>
  );
}
