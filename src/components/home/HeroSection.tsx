import { motion } from 'framer-motion';
import { Play, ChevronRight, Star } from 'lucide-react';
import Button from '../ui/Button';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900">
      {/* Decorative elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-info-500/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-1/3 left-1/4 w-48 h-48 bg-success-500/10 rounded-full blur-2xl animate-pulse"></div>
      
      <div className="container mx-auto px-4 py-16 md:py-28 lg:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-800 font-medium text-sm mb-6 border border-primary-200">
              <Star size={14} className="mr-1 text-primary-600" />
              <span>Trusted by 1,000+ sports organizations</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight">
              The Ultimate Sports <span className="text-success-400">Contest</span> & <span className="text-info-400">Engagement</span> Platform
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-primary-100 leading-relaxed">
              Host exciting competitions, increase fan engagement, and showcase the best moments from your sports organization with our modern voting platform.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/auth/register" className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto shadow-lg shadow-primary-500/30 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 transition-all duration-300"
                >
                  Get Started <ChevronRight size={18} className="ml-1" />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto border-white text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
              >
                <Play size={18} className="mr-2" /> Watch Demo
              </Button>
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 text-primary-200">
              <div className="flex items-center">
                <span className="flex -space-x-2 mr-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i} 
                      src={`https://i.pravatar.cc/32?img=${i + 10}`} 
                      alt="User avatar" 
                      className="w-8 h-8 rounded-full border-2 border-primary-800 shadow-md"
                    />
                  ))}
                </span>
                <span className="text-sm">Joined this month</span>
              </div>
              
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} className="text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                <span className="text-sm">5.0 (2.5k+ reviews)</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mt-8 lg:mt-0 max-w-xl mx-auto lg:mx-0"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl border border-white/10 transition-all duration-300 hover:shadow-primary-500/20">
              <div className="aspect-video relative">
                <img 
                  src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1470&auto=format&fit=crop" 
                  alt="Soccer goal celebration" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center group cursor-pointer">
                  <div className="w-16 h-16 bg-primary-600/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover:scale-110">
                    <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 md:p-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-white font-semibold text-lg">Goal of the Month</h3>
                      <p className="text-primary-100 text-sm">Manchester United vs. Liverpool</p>
                    </div>
                    <div className="flex items-center bg-primary-600/90 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full shadow-md">
                      <span>34K votes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-success-400 rounded-lg rotate-12 -z-10 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-info-500 rounded-full -z-10 opacity-70"></div>
            
            {/* Floating badges */}
            <div className="absolute -top-2 -left-2 bg-white rounded-lg shadow-lg p-2 transform -rotate-6">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-success-500"></div>
                <span className="text-xs font-medium">Live Contest</span>
              </div>
            </div>
            
            <div className="absolute -bottom-2 -right-2 bg-white rounded-lg shadow-lg p-2 transform rotate-3">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-primary-500"></div>
                <span className="text-xs font-medium">Featured</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto fill-white">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default HeroSection;
