import { motion } from 'framer-motion';
import { Award, MessageCircle, Share2, ThumbsUp, Play } from 'lucide-react';

interface VideoCardProps {
  title: string;
  thumbnail: string;
  votes: number;
  comments: number;
  athlete: string;
  team: string;
  category: string;
  featured?: boolean;
}

const VideoCard = ({ 
  title, 
  thumbnail, 
  votes, 
  comments, 
  athlete, 
  team, 
  category,
  featured = false 
}: VideoCardProps) => {
  return (
    <motion.div 
      className={`rounded-xl overflow-hidden shadow-card hover:shadow-xl transition-all duration-300 bg-white border border-gray-100 h-full ${featured ? 'md:col-span-2' : ''}`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative group">
        <img 
          src={thumbnail} 
          alt={title} 
          className="w-full h-48 sm:h-52 object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 bg-primary-600/90 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
          {category}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex items-end transition-opacity duration-300">
          <div className="p-4 text-white w-full">
            <p className="font-bold truncate text-base">{title}</p>
            <p className="text-sm opacity-90 truncate">{athlete} · {team}</p>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.div 
            className="w-14 h-14 bg-primary-600/90 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Play size={24} className="text-white ml-1" />
          </motion.div>
        </div>
        {featured && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-primary-600 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
            <Award size={14} />
            <span>Featured</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center text-primary-600">
              <ThumbsUp size={16} className="mr-1" />
              <span className="text-sm font-medium">{votes.toLocaleString()}</span>
            </div>
            <div className="flex items-center text-gray-500">
              <MessageCircle size={16} className="mr-1" />
              <span className="text-sm">{comments.toLocaleString()}</span>
            </div>
          </div>
          <motion.button 
            className="text-gray-500 hover:text-primary-600 transition-colors p-1.5 rounded-full hover:bg-gray-100"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Share2 size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoCard;
