import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VideoCard from '../ui/VideoCard';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FeaturedVideosProps {
  title: string;
  subtitle?: string;
  videos: {
    id: string;
    title: string;
    thumbnail: string;
    votes: number;
    comments: number;
    athlete: string;
    team: string;
    category: string;
    featured?: boolean;
  }[];
}

const FeaturedVideos = ({ title, subtitle, videos }: FeaturedVideosProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const videosPerPage = 4;
  const totalPages = Math.ceil(videos.length / videosPerPage);
  
  const handlePrevPage = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };
  
  const handleNextPage = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };
  
  const currentVideos = videos.slice(
    currentPage * videosPerPage,
    (currentPage + 1) * videosPerPage
  );
  
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-primary-700 font-medium text-sm mb-3">
              <span>Featured Collection</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">{title}</h2>
            {subtitle && <p className="text-gray-600 mt-2 max-w-2xl">{subtitle}</p>}
          </div>
          
          <div className="flex items-center gap-3">
            <Link 
              to="/contests" 
              className="hidden md:flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              View all <ArrowRight size={16} className="ml-1" />
            </Link>
            <div className="flex items-center gap-2">
              <motion.button 
                onClick={handlePrevPage}
                className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 hover:border-primary-200 transition-all shadow-sm"
                aria-label="Previous page"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft size={20} className="text-gray-600" />
              </motion.button>
              <motion.button 
                onClick={handleNextPage}
                className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 hover:border-primary-200 transition-all shadow-sm"
                aria-label="Next page"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight size={20} className="text-gray-600" />
              </motion.button>
            </div>
          </div>
        </motion.div>
        
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentPage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
            >
              {currentVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <VideoCard
                    title={video.title}
                    thumbnail={video.thumbnail}
                    votes={video.votes}
                    comments={video.comments}
                    athlete={video.athlete}
                    team={video.team}
                    category={video.category}
                    featured={video.featured}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-between items-center mt-10 gap-4">
          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  index === currentPage ? 'bg-primary-600' : 'bg-gray-200'
                } hover:bg-primary-400`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>
          
          <Link 
            to="/contests" 
            className="flex md:hidden items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            View all <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedVideos;
