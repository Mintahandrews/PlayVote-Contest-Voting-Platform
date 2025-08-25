import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Package, CreditCard, LogOut, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import Logo from '../ui/Logo';
import Button from '../ui/Button';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  
  const isAuthPage = location.pathname.includes('/auth');
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { 
      name: 'Competitions', 
      path: '#',
      dropdown: true,
      items: [
        { name: 'All Contests', path: '/contests' },
        { name: 'Competitions', path: '/competitions' },
        { name: 'Leaderboards', path: '/leaderboards' },
      ] 
    },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Vote Packages', path: '/vote-packages' },
    { 
      name: 'Resources', 
      path: '#',
      dropdown: true,
      items: [
        { name: 'Blog', path: '/blog' },
        { name: 'Case Studies', path: '/case-studies' },
        { name: 'API Documentation', path: '/api' },
        { name: 'Help Center', path: '/help-center' },
      ] 
    },
    { 
      name: 'Company', 
      path: '#',
      dropdown: true,
      items: [
        { name: 'About Us', path: '/about' },
        { name: 'Careers', path: '/careers' },
        { name: 'Press', path: '/press' },
        { name: 'Contact', path: '/contact' },
      ] 
    },
  ];
  
  const handleLogout = async () => {
    await logout();
    setIsUserMenuOpen(false);
  };
  
  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };
  
  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // Close dropdowns when route changes
  useEffect(() => {
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="mr-8">
              <Logo />
            </Link>
            
            <nav className="hidden md:flex space-x-6" ref={dropdownRef}>
              {navLinks.map((link) => (
                <div key={link.name} className="relative">
                  {link.dropdown ? (
                    <>
                      <button 
                        onClick={() => toggleDropdown(link.name)}
                        className={`text-sm font-medium hover:text-amber-600 transition-colors flex items-center ${
                          link.items?.some(item => location.pathname === item.path) ? 'text-amber-600' : 'text-gray-700'
                        }`}
                      >
                        {link.name}
                        {activeDropdown === link.name ? (
                          <ChevronUp className="ml-1 h-4 w-4" />
                        ) : (
                          <ChevronDown className="ml-1 h-4 w-4" />
                        )}
                      </button>
                      
                      {activeDropdown === link.name && (
                        <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                          {link.items?.map((item) => (
                            <Link 
                              key={item.name}
                              to={item.path}
                              className={`block px-4 py-2 text-sm hover:bg-gray-100 ${
                                location.pathname === item.path ? 'text-amber-600' : 'text-gray-700'
                              }`}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link 
                      to={link.path}
                      className={`text-sm font-medium hover:text-amber-600 transition-colors ${
                        location.pathname === link.path ? 'text-amber-600' : 'text-gray-700'
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>
          
          {!isAuthPage && !isAuthenticated && (
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/auth/login">
                <Button variant="outline" size="sm">Log in</Button>
              </Link>
              <Link to="/auth/register">
                <Button size="sm" className="bg-amber-500 hover:bg-amber-600">Sign up</Button>
              </Link>
            </div>
          )}
          
          {!isAuthPage && isAuthenticated && (
            <div className="hidden md:flex items-center space-x-4">
              {user?.voteBalance !== undefined && (
                <span className="text-sm font-medium text-gray-700">
                  {user.voteBalance} votes
                </span>
              )}
              
              <div className="relative">
                <button 
                  className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                >
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center overflow-hidden">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user?.name} className="w-full h-full object-cover" />
                    ) : (
                      <User size={16} className="text-amber-600" />
                    )}
                  </div>
                </button>
                
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <Link 
                      to="/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <User size={16} className="mr-2" />
                      Profile
                    </Link>
                    <Link 
                      to="/subscription-management"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <Package size={16} className="mr-2" />
                      Subscriptions
                    </Link>
                    <Link 
                      to="/vote-packages"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <CreditCard size={16} className="mr-2" />
                      Buy Votes
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut size={16} className="mr-2" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
              
              <Link to="/dashboard">
                <Button size="sm" className="bg-amber-500 hover:bg-amber-600">Dashboard</Button>
              </Link>
            </div>
          )}
          
          <button 
            className="md:hidden flex items-center" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="md:hidden absolute top-full left-0 right-0 bg-white shadow-md"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container mx-auto px-4 py-3 flex flex-col space-y-3">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.dropdown ? (
                    <div className="py-2">
                      <button 
                        onClick={() => toggleDropdown(link.name)}
                        className={`w-full text-left flex items-center justify-between text-sm font-medium hover:text-amber-600 transition-colors ${
                          link.items?.some(item => location.pathname === item.path) ? 'text-amber-600' : 'text-gray-700'
                        }`}
                      >
                        <span>{link.name}</span>
                        {activeDropdown === link.name ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                      
                      {activeDropdown === link.name && (
                        <div className="mt-1 ml-4 border-l border-gray-200 pl-4 space-y-2">
                          {link.items?.map((item) => (
                            <Link 
                              key={item.name}
                              to={item.path}
                              className={`block py-1 text-sm hover:text-amber-600 ${
                                location.pathname === item.path ? 'text-amber-600' : 'text-gray-600'
                              }`}
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link 
                      to={link.path}
                      className={`py-2 block text-sm font-medium hover:text-amber-600 transition-colors ${
                        location.pathname === link.path ? 'text-amber-600' : 'text-gray-700'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
              
              {!isAuthPage && !isAuthenticated && (
                <div className="flex flex-col space-y-2 pt-2 border-t border-gray-100">
                  <Link to="/auth/login" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" fullWidth>Log in</Button>
                  </Link>
                  <Link to="/auth/register" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button fullWidth>Sign up</Button>
                  </Link>
                </div>
              )}
              
              {!isAuthPage && isAuthenticated && (
                <div className="flex flex-col space-y-2 pt-2 border-t border-gray-100">
                  <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" fullWidth className="justify-start">
                      <User size={16} className="mr-2" /> Profile
                    </Button>
                  </Link>
                  <Link to="/subscription-management" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" fullWidth className="justify-start">
                      <Package size={16} className="mr-2" /> Subscriptions
                    </Button>
                  </Link>
                  <Link to="/vote-packages" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" fullWidth className="justify-start">
                      <CreditCard size={16} className="mr-2" /> Buy Votes
                    </Button>
                  </Link>
                  <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button fullWidth>Dashboard</Button>
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="mt-2 text-sm text-red-600 hover:text-red-800 flex items-center justify-center"
                  >
                    <LogOut size={16} className="mr-1" /> Sign out
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
