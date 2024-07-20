import React from 'react';

interface CustomInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  name?: string;
  type: string;
}

const CustomInput: React.FC<CustomInputProps> = ({ value, onChange, placeholder, name, type }) => {
  return (
    <div className='pl-3 py-3 bg-tg-bg'>
      <input
        className="flex pl-3 block outline-0 w-full bg-tg-bg py-1.5 text-tg-text placeholder:text-tg-hint"
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default CustomInput;
