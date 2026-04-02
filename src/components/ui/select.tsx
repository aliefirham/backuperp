'use client';

import * as React from 'react';

interface SelectProps {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

interface SelectContextType {
  value?: string;
  onValueChange?: (value: string) => void;
}

const SelectContext = React.createContext<SelectContextType>({});

export function Select({ value, onValueChange, children }: SelectProps) {
  return (
    <SelectContext.Provider value={{ value, onValueChange }}>
      {children}
    </SelectContext.Provider>
  );
}

interface SelectTriggerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function SelectTrigger({ children, className, style }: SelectTriggerProps) {
  const { value, onValueChange } = React.useContext(SelectContext);
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        onBlur={() => setOpen(false)}
        className={`flex h-10 w-full items-center justify-between rounded-md border-2 border-gray-300 bg-white px-3 py-2 text-sm font-normal focus:outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50 ${className || ''}`}
        style={{ color: '#0f172a', ...style }}
      >
        {children}
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-md border-2 border-gray-200 bg-white shadow-lg">
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child) && child.type === SelectContent) {
              return React.cloneElement(child, { value, onValueChange, onClose: () => setOpen(false) } as any);
            }
            return null;
          })}
        </div>
      )}
    </div>
  );
}

interface SelectContentProps {
  children: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
  onClose?: () => void;
}

export function SelectContent({ children, value, onValueChange, onClose }: SelectContentProps) {
  return (
    <div className="p-1">
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as any, { value, onValueChange, onClose });
        }
        return child;
      })}
    </div>
  );
}

interface SelectItemProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export function SelectItem({ value, children, className }: SelectItemProps) {
  const { value: selectedValue, onValueChange, onClose } = React.useContext(SelectContext) as SelectContextType & { onClose?: () => void };
  
  const handleClick = () => {
    onValueChange?.(value);
    onClose?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 px-2 text-sm font-normal outline-none hover:bg-slate-100 ${selectedValue === value ? 'bg-blue-50' : ''} ${className || ''}`}
      style={{ color: '#0f172a' }}
    >
      {children}
      {selectedValue === value && (
        <svg className="ml-auto h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )}
    </button>
  );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value } = React.useContext(SelectContext);
  return <span>{value || placeholder}</span>;
}
