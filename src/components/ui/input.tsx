import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={`flex h-10 w-full rounded-md border-2 border-gray-300 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50 ${className || ''}`}
        ref={ref}
        style={{ color: '#0f172a' }}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
