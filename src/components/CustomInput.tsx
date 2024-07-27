import React from 'react';

interface CustomInputProps {
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  name?: string;
  type: string;
  min?: number;
  max?: number | string;
  readonly?: boolean;
  suffix?: string;
}

const CustomInput: React.FC<CustomInputProps> = ({ 
  value, 
  onChange, 
  placeholder, 
  name, 
  type, 
  min, 
  readonly = false,
  suffix
}) => {
  // For number inputs, convert empty string to undefined
  const inputValue = type === 'number' && value === 0 ? '' : value;

  return (
    <div className='pl-3 py-3 bg-tg-bg relative flex items-center'>
      <input
        className="flex-grow pl-3 block outline-0 w-full bg-tg-bg py-1.5 text-tg-text placeholder:text-tg-hint pr-12"
        type={type}
        name={name}
        placeholder={placeholder}
        value={inputValue}
        onChange={onChange}
        min={min}
        readOnly={readonly}
      />
      {suffix && (
        <span className="absolute right-3 text-tg-link">
          {suffix}
        </span>
      )}
    </div>
  );
};

export default CustomInput;