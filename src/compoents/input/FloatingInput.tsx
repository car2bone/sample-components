import React from 'react';

type Variant = 'standard' | 'filled' | 'outlined';

interface FloatingInputProps {
    label: string;
    variant?: Variant;
    value?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const variantClasses: Record<Variant, string> = {
    standard: 'border-b-2 bg-transparent border-gray-300 focus:border-blue-500',
    filled: 'border-none bg-gray-100 rounded-t px-2 pt-4 pb-1 focus:bg-gray-50',
    outlined:
        'border border-gray-300 rounded px-2 pt-4 pb-1 focus:border-blue-500'
};

export function FloatingInput({
    label,
    variant = 'standard',
    value,
    onChange
}: FloatingInputProps) {
    return (
        <div className="relative my-4">
            <input
                className={`peer block appearance-none w-full outline-none transition-all
          placeholder-transparent 
          ${variantClasses[variant]}`}
                value={value}
                onChange={onChange}
                type="text"
                placeholder={label}
            />
            <label
                className={`absolute left-2 top-0  origin-0 text-gray-500 
          pointer-events-none transition-all 
          peer-focus:top-0
          peer-focus:text-blue-500
          ${variant === 'outlined' ? 'px-1 bg-white' : ''}`}
            >
                {label}
            </label>
        </div>
    );
}

export default FloatingInput;