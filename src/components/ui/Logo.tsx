interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

const Logo = ({ size = 'md', variant = 'dark' }: LogoProps) => {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl',
  };
  
  const colorClasses = {
    light: 'text-white',
    dark: 'text-blue-600',
  };
  
  return (
    <div className={`font-bold ${sizeClasses[size]} ${colorClasses[variant]} flex items-center`}>
      <span className="mr-1">Vote</span>
      <span className={`${variant === 'light' ? 'text-blue-400' : 'text-blue-800'}`}>Stash</span>
      <div className={`ml-1 ${variant === 'light' ? 'text-blue-300' : 'text-blue-500'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6'}>
          <path fillRule="evenodd" d="M11.47 4.72a.75.75 0 011.06 0l3.75 3.75a.75.75 0 01-1.06 1.06L12 6.31 8.78 9.53a.75.75 0 01-1.06-1.06l3.75-3.75zm-3.75 9.75a.75.75 0 011.06 0L12 17.69l3.22-3.22a.75.75 0 111.06 1.06l-3.75 3.75a.75.75 0 01-1.06 0l-3.75-3.75a.75.75 0 010-1.06z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  );
};

export default Logo;
