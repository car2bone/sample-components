import React from 'react';

type Variant = 'outlined' | 'filled' | 'standard';
type IconPosition = 'left' | 'right';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  variant?: Variant;
  icon?: React.ReactNode;
  iconPosition?: IconPosition;
}

const MaterialStyleInput: React.FC<Props> = ({
  label,
  variant = 'outlined',
  icon,
  iconPosition = 'left',
  ...props
}) => {
  const baseClasses = `w-full peer placeholder-transparent rounded-md 
    border-gray-300 focus:outline-none focus:border-blue-500 transition-all`;

  const variantClasses =
    variant === 'filled'
      ? 'bg-gray-100 border-0 border-b-2'
      : variant === 'standard'
        ? 'bg-transparent border-b-2'
        : 'bg-transparent border';

  return (
    <div className="relative my-4 flex items-center">
      {icon && iconPosition === 'left' && <div className="mr-2">{icon}</div>}
      <div className="relative flex-1">
        <input
          {...props}
          placeholder={label}
          className={`${baseClasses} ${variantClasses}`}
          id={props.id || label}
        />
        <label
          htmlFor={props.id || label}
          className="absolute left-1 top-0 text-gray-500 text-sm
            transition-all px-1 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base
            peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-xs
            peer-focus:text-blue-500"
        >
          {label}
        </label>
      </div>
      {icon && iconPosition === 'right' && <div className="ml-2">{icon}</div>}
    </div>
  );
};

export default MaterialStyleInput;