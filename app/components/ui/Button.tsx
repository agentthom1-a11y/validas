import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      disabled,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'font-semibold transition-all duration-200 ease-in-out active:scale-[0.98] disabled:cursor-not-allowed';

    const variantStyles = {
      primary: 'bg-black text-white hover:bg-[#1A1A1A] active:bg-[#333333] disabled:bg-gray-200 disabled:text-gray-400',
      secondary: 'bg-white text-black border border-gray-200 hover:bg-gray-50 active:bg-gray-100 disabled:border-gray-100 disabled:text-gray-400',
      ghost: 'bg-transparent text-black hover:bg-gray-50 active:bg-gray-100 disabled:text-gray-400',
    };

    const sizeStyles = {
      sm: 'px-3 py-2 text-sm h-9',
      md: 'px-5 py-2.5 text-base h-11',
      lg: 'px-6 py-3 text-base h-12',
    };

    const widthStyles = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyles} rounded-lg ${className}`}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
            Loading...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
