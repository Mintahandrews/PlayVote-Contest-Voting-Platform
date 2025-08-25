import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Logo from '../ui/Logo';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  showBackLink?: boolean;
}

const AuthLayout = ({ 
  children, 
  title, 
  subtitle, 
  showBackLink = true 
}: AuthLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left panel with background image */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <div className="absolute inset-0 bg-blue-700">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-800 to-blue-900 opacity-90"></div>
            <img 
              src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1470&auto=format&fit=crop" 
              alt="Sports" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-70"
            />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="max-w-md text-center">
                <Logo variant="light" size="lg" />
                <h2 className="text-white text-2xl font-bold mt-8 mb-4">The Ultimate Sports Contest Platform</h2>
                <p className="text-blue-100">
                  Create engaging competitions, boost fan participation, and showcase the best moments in your sport.
                </p>
                <div className="mt-12 grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-white text-3xl font-bold">1000+</div>
                    <div className="text-blue-100 text-sm">Sports Organizations</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-white text-3xl font-bold">5M+</div>
                    <div className="text-blue-100 text-sm">Monthly Votes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right panel with auth form */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <header className="p-4 flex items-center">
            <div className="flex-1 flex">
              {showBackLink && (
                <Link to="/" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                  <ArrowLeft size={16} className="mr-1" />
                  <span className="text-sm">Back to home</span>
                </Link>
              )}
            </div>
            <div className="lg:hidden">
              <Logo />
            </div>
            <div className="flex-1 flex justify-end">
              {/* Empty div for layout balance */}
            </div>
          </header>
          
          <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
            <div className="w-full max-w-md">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
              {subtitle && <p className="text-gray-600 mb-8">{subtitle}</p>}
              
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
