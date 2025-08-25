import { useState } from 'react';
// motion import removed as it's unused
import { Calendar, Check, DollarSign, FileQuestion, MessageCircle, Share2, Tag, ThumbsUp, Trophy, Medal, Flag, Users } from 'lucide-react';
import Button from '../../ui/Button';

interface ContestPreviewStepProps {
  formData: any;
  prevStep: () => void;
  handleSubmit: () => void;
}

const ContestPreviewStep = ({ 
  formData, 
  prevStep, 
  handleSubmit 
}: ContestPreviewStepProps) => {
  const [isLoading, setIsLoading] = useState(false);
  
  const submitContest = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      handleSubmit();
    }, 1500);
  };
  
  const renderMediaPreview = () => {
    if (formData.media && formData.media.length > 0) {
      return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
          {formData.media.map((item: any) => (
            <div key={item.id} className="rounded-lg overflow-hidden bg-gray-100 aspect-square">
              {item.type?.startsWith('image/') ? (
                <img src={item.preview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-blue-50">
                  <FileQuestion size={24} className="text-blue-500" />
                </div>
              )}
            </div>
          ))}
        </div>
      );
    }
    
    return (
      <div className="text-gray-500 italic">No media previews available</div>
    );
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        <Trophy className="inline-block mr-2 text-amber-500" size={24} />
        Preview & Launch
      </h2>
      <p className="text-gray-600 mb-6">
        Review your sports contest details before launching
      </p>
      
      <div className="space-y-8">
        {/* Contest Preview */}
        <div className="rounded-lg overflow-hidden border border-gray-200">
          <div className="bg-gray-50 p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Contest Preview</h3>
          </div>
          
          <div className="p-4">
            <div className="max-w-xl mx-auto">
              <div className="space-y-6">
                {/* Header */}
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{formData.title || 'Untitled Contest'}</h1>
                  <p className="text-gray-600 mt-2">{formData.description || 'No description provided'}</p>
                </div>
                
                {/* Details */}
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar size={16} className="mr-1.5" />
                    <span>
                      {formData.startDate ? new Date(formData.startDate).toLocaleDateString() : 'TBD'} 
                      {' '} - {' '}
                      {formData.endDate ? new Date(formData.endDate).toLocaleDateString() : 'TBD'}
                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign size={16} className="mr-1.5 text-amber-500" />
                    <span>
                      {formData.monetizationType === 'paid' 
                        ? `$${formData.pricePerVote} per vote` 
                        : 'Free fan voting'}
                    </span>
                  </div>
                  
                  {formData.hasCategories && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Flag size={16} className="mr-1.5 text-amber-500" />
                      <span>{formData.categories?.length || 0} divisions</span>
                    </div>
                  )}
                </div>
                
                {/* Media */}
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    {formData.mediaType === 'video' ? 'Play Highlights' : 'Action Shots'}
                  </h3>
                  {renderMediaPreview()}
                </div>
                
                {/* Example Entry */}
                <div className="mt-6 border border-gray-200 rounded-lg overflow-hidden">
                  <div className="aspect-video bg-gray-100 relative">
                    {formData.media && formData.media[0]?.preview ? (
                      <img 
                        src={formData.media[0].preview} 
                        alt="Preview" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-amber-50">
                        <FileQuestion size={40} className="text-amber-500" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                      <div className="p-4 text-white">
                        <p className="font-bold">Example Entry</p>
                        <p className="text-sm opacity-90">Contestant Name</p>
                      </div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-12 h-12 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer">
                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-white">
                    <div className="flex justify-between items-center mt-1">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-amber-600">
                          <ThumbsUp size={16} className="mr-1" />
                          <span className="text-sm font-medium">0</span>
                        </div>
                        <div className="flex items-center text-gray-500">
                          <MessageCircle size={16} className="mr-1" />
                          <span className="text-sm">0</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="text-gray-500 hover:text-amber-600 transition-colors">
                          <Share2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Summary */}
        <div className="rounded-lg border border-gray-200 overflow-hidden">
          <div className="bg-gray-50 p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Contest Summary</h3>
          </div>
          
          <div className="p-4">
            <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-gray-500">Contest Type</dt>
                <dd className="mt-1 text-sm text-gray-900 capitalize">
                  {formData.contestType === 'single' ? 'MVP Contest' : 'All-Star Selection'}
                </dd>
              </div>
              
              <div>
                <dt className="text-sm font-medium text-gray-500">Media Type</dt>
                <dd className="mt-1 text-sm text-gray-900 capitalize">
                  {formData.mediaType === 'video' ? 'Play Highlights' : 'Action Shots'}
                </dd>
              </div>
              
              <div>
                <dt className="text-sm font-medium text-gray-500">Divisions</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {formData.hasCategories 
                    ? `${formData.categories?.length || 0} divisions` 
                    : 'Single division'}
                </dd>
              </div>
              
              <div>
                <dt className="text-sm font-medium text-gray-500">Media Items</dt>
                <dd className="mt-1 text-sm text-gray-900">{formData.media?.length || 0} items</dd>
              </div>
              
              <div>
                <dt className="text-sm font-medium text-gray-500">Duration</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {formData.startDate && formData.endDate 
                    ? `${new Date(formData.startDate).toLocaleDateString()} to ${new Date(formData.endDate).toLocaleDateString()}`
                    : 'Not specified'}
                </dd>
              </div>
              
              <div>
                <dt className="text-sm font-medium text-gray-500">Fan Voting</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {formData.monetizationType === 'paid' 
                    ? `Premium ($${formData.pricePerVote} per vote)` 
                    : 'Free'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-between">
        <Button type="button" variant="outline" onClick={prevStep}>
          Back
        </Button>
        <Button 
          onClick={submitContest}
          isLoading={isLoading}
          className="bg-amber-500 hover:bg-amber-600"
        >
          <Check size={16} className="mr-1.5" /> Launch Sports Contest
        </Button>
      </div>
    </div>
  );
};

export default ContestPreviewStep;
