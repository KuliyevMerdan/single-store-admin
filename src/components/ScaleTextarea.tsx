import React, { useState, useRef, useEffect } from 'react';

interface AutoResizableTextareaProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  name?: string;
  maxHeight?: number;
}

const AutoResizableTextarea: React.FC<AutoResizableTextareaProps> = ({
  value,
  onChange,
  placeholder,
  name,
  maxHeight = 200, // default max height
}) => {
  const [textareaHeight, setTextareaHeight] = useState('auto');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'; // Reset the height
      const newHeight = Math.min(textareaRef.current.scrollHeight, maxHeight) + 'px';
      setTextareaHeight(newHeight);
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [value, maxHeight]);

  return (
    <div className='w-full' style={{ position: 'relative' }}>
      <textarea
        ref={textareaRef}
        className="mt-5 flex items-center pl-6 block outline-0 w-full bg-tg-bg text-tg-text placeholder:text-tg-hint"
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e);
          adjustTextareaHeight();
        }}
        style={{
          height: textareaHeight,
          maxHeight: `${maxHeight}px`,
          overflow: 'hidden', // remove scrollbar
          resize: 'none',
        }}
      />
    </div>
  );
};

export default AutoResizableTextarea;
