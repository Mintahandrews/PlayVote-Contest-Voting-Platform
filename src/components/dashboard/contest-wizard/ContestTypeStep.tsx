import { motion } from 'framer-motion';
import { Grid3x3, Image, Layers, Video } from 'lucide-react';
import Button from '../../ui/Button';

interface ContestTypeStepProps {
  formData: any;
  updateFormData: (data: any) => void;
  nextStep: () => void;
}

const ContestTypeStep = ({ formData, updateFormData, nextStep }: ContestTypeStepProps) => {
  const handleTypeSelect = (type: string) => {
    updateFormData({ contestType: type });
  };
  
  const handleMediaTypeSelect = (type: string) => {
    updateFormData({ mediaType: type });
  };
  
  const handleCategoriesSelect = (hasCategories: boolean) => {
    updateFormData({ hasCategories });
  };
  
  const isNextDisabled = !formData.contestType || !formData.mediaType || formData.hasCategories === undefined;
  
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Create Your Sports Contest</h2>
      
      <div className="space-y-8">
        {/* Contest Type Selection */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Contest Type</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg border-2 cursor-pointer ${
                formData.contestType === 'single' 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTypeSelect('single')}
            >
              <div className="flex items-start">
                <div className={`p-2 rounded-full ${
                  formData.contestType === 'single' ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <Trophy size={20} className={formData.contestType === 'single' ? 'text-blue-600' : 'text-gray-500'} />
                </div>
                <div className="ml-3">
                  <h3 className={`text-base font-medium ${
                    formData.contestType === 'single' ? 'text-blue-600' : 'text-gray-900'
                  }`}>
                    MVP Contest
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Fans vote to select a single champion or MVP
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg border-2 cursor-pointer ${
                formData.contestType === 'ranking' 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTypeSelect('ranking')}
            >
              <div className="flex items-start">
                <div className={`p-2 rounded-full ${
                  formData.contestType === 'ranking' ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <Ranking size={20} className={formData.contestType === 'ranking' ? 'text-blue-600' : 'text-gray-500'} />
                </div>
                <div className="ml-3">
                  <h3 className={`text-base font-medium ${
                    formData.contestType === 'ranking' ? 'text-blue-600' : 'text-gray-900'
                  }`}>
                    All-Star Selection
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Select top performers in ranked order
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Media Type Selection */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Media Type</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg border-2 cursor-pointer ${
                formData.mediaType === 'video' 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleMediaTypeSelect('video')}
            >
              <div className="flex items-start">
                <div className={`p-2 rounded-full ${
                  formData.mediaType === 'video' ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <Video size={20} className={formData.mediaType === 'video' ? 'text-blue-600' : 'text-gray-500'} />
                </div>
                <div className="ml-3">
                  <h3 className={`text-base font-medium ${
                    formData.mediaType === 'video' ? 'text-blue-600' : 'text-gray-900'
                  }`}>
                    Play Highlights
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Fans vote on video highlights and plays
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg border-2 cursor-pointer ${
                formData.mediaType === 'photo' 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleMediaTypeSelect('photo')}
            >
              <div className="flex items-start">
                <div className={`p-2 rounded-full ${
                  formData.mediaType === 'photo' ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <Image size={20} className={formData.mediaType === 'photo' ? 'text-blue-600' : 'text-gray-500'} />
                </div>
                <div className="ml-3">
                  <h3 className={`text-base font-medium ${
                    formData.mediaType === 'photo' ? 'text-blue-600' : 'text-gray-900'
                  }`}>
                    Action Shots
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Fans vote on sports photography and moments
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Categories Selection */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Categories</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg border-2 cursor-pointer ${
                formData.hasCategories === true 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleCategoriesSelect(true)}
            >
              <div className="flex items-start">
                <div className={`p-2 rounded-full ${
                  formData.hasCategories === true ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <Layers size={20} className={formData.hasCategories === true ? 'text-blue-600' : 'text-gray-500'} />
                </div>
                <div className="ml-3">
                  <h3 className={`text-base font-medium ${
                    formData.hasCategories === true ? 'text-blue-600' : 'text-gray-900'
                  }`}>
                    Multiple Divisions
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Organize by sports, leagues, or positions
                  </p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg border-2 cursor-pointer ${
                formData.hasCategories === false 
                  ? 'border-blue-600 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleCategoriesSelect(false)}
            >
              <div className="flex items-start">
                <div className={`p-2 rounded-full ${
                  formData.hasCategories === false ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <Grid3x3 size={20} className={formData.hasCategories === false ? 'text-blue-600' : 'text-gray-500'} />
                </div>
                <div className="ml-3">
                  <h3 className={`text-base font-medium ${
                    formData.hasCategories === false ? 'text-blue-600' : 'text-gray-900'
                  }`}>
                    Single Division
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    All competitors in one championship bracket
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-end">
        <Button
          onClick={nextStep}
          disabled={isNextDisabled}
          className="mt-8 w-full sm:w-auto bg-amber-500 hover:bg-amber-600"
        >
          Continue to Next Step
        </Button>
      </div>
    </div>
  );
};

// Trophy icon component
const Trophy = ({ size, className }: { size: number, className: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
    <path d="M4 22h16"></path>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
  </svg>
);

// Ranking icon component
const Ranking = ({ size, className }: { size: number, className: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M4 20h16"></path>
    <path d="M4 4v16"></path>
    <path d="M9 4v16"></path>
    <path d="M14 4v16"></path>
    <path d="M19 4v16"></path>
    <path d="M4 9h16"></path>
    <path d="M4 14h16"></path>
  </svg>
);

export default ContestTypeStep;
