import { forwardRef } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  fullWidth?: boolean;
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    children, 
    variant = 'primary', 
    size = 'md', 
    className = '', 
    fullWidth = false,
    isLoading = false,
    ...props 
  }, ref) => {
    const baseClasses = "font-semibold rounded-lg transition-all duration-200 flex items-center justify-center";
    
    const variantClasses = {
      primary: "bg-amber-500 text-white hover:bg-amber-600 shadow-md hover:shadow-lg",
      secondary: "bg-amber-100 text-amber-700 hover:bg-amber-200",
      outline: "bg-transparent border-2 border-amber-500 text-amber-600 hover:bg-amber-50",
      ghost: "bg-transparent text-amber-600 hover:bg-amber-50"
    };
    
    const sizeClasses = {
      sm: "text-sm py-1.5 px-3",
      md: "text-base py-2.5 px-5",
      lg: "text-lg py-3 px-6"
    };
    
    const widthClass = fullWidth ? "w-full" : "";
    
    return (
      <button
        ref={ref}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className} ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <div className="flex items-center">
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Loading...</span>
          </div>
        ) : children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
