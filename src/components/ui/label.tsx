import * as React from 'react';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={`text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className || ''}`}
        style={{ color: '#0f172a' }}
        {...props}
      />
    );
  }
);
Label.displayName = 'Label';

export { Label };
