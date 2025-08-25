import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ContestTypeStep from '../../components/dashboard/contest-wizard/ContestTypeStep';
import MediaUploadStep from '../../components/dashboard/contest-wizard/MediaUploadStep';
import ContestDetailsStep from '../../components/dashboard/contest-wizard/ContestDetailsStep';
import MonetizationStep from '../../components/dashboard/contest-wizard/MonetizationStep';
import CategoryManagementStep from '../../components/dashboard/contest-wizard/CategoryManagementStep';
import ContestPreviewStep from '../../components/dashboard/contest-wizard/ContestPreviewStep';

const steps = [
  { id: 'type', name: 'Contest Type' },
  { id: 'media', name: 'Media Upload' },
  { id: 'details', name: 'Contest Details' },
  { id: 'monetization', name: 'Monetization' },
  { id: 'categories', name: 'Categories' },
  { id: 'preview', name: 'Preview & Launch' }
];

const NewContestPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    contestType: '',
    mediaType: '',
    hasCategories: false,
    media: [],
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    monetizationType: 'free',
    pricePerVote: 0.99,
    categories: [],
  });
  
  const updateFormData = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };
  
  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };
  
  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };
  
  const handleSubmit = () => {
    // In a real app, this would submit the contest data to the server
    console.log('Contest created:', formData);
    navigate('/dashboard');
  };
  
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <ContestTypeStep 
            formData={formData} 
            updateFormData={updateFormData} 
            nextStep={nextStep} 
          />
        );
      case 1:
        return (
          <MediaUploadStep 
            formData={formData} 
            updateFormData={updateFormData} 
            nextStep={nextStep} 
            prevStep={prevStep} 
          />
        );
      case 2:
        return (
          <ContestDetailsStep 
            formData={formData} 
            updateFormData={updateFormData} 
            nextStep={nextStep} 
            prevStep={prevStep} 
          />
        );
      case 3:
        return (
          <MonetizationStep 
            formData={formData} 
            updateFormData={updateFormData} 
            nextStep={nextStep} 
            prevStep={prevStep} 
          />
        );
      case 4:
        return (
          <CategoryManagementStep 
            formData={formData} 
            updateFormData={updateFormData} 
            nextStep={nextStep} 
            prevStep={prevStep} 
          />
        );
      case 5:
        return (
          <ContestPreviewStep 
            formData={formData} 
            prevStep={prevStep} 
            handleSubmit={handleSubmit} 
          />
        );
      default:
        return null;
    }
  };
  
  return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Create New Contest</h1>
          <p className="mt-2 text-gray-600">
            Set up a new contest to engage your fans and showcase your best content.
          </p>
        </div>
        
        {/* Progress steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center">
                <div 
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 font-semibold ${
                    index < currentStep 
                      ? 'bg-blue-600 text-white border-blue-600' 
                      : index === currentStep 
                      ? 'border-blue-600 text-blue-600' 
                      : 'border-gray-300 text-gray-400'
                  }`}
                >
                  {index < currentStep ? (
                    <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                <div className={`mt-2 text-xs ${
                  index <= currentStep ? 'text-blue-600 font-medium' : 'text-gray-500'
                }`}>
                  {step.name}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 hidden sm:block">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div 
                  key={step.id} 
                  className={`h-1 w-full ${
                    index < steps.length - 1 ? (
                      index < currentStep 
                        ? 'bg-blue-600' 
                        : 'bg-gray-200'
                    ) : 'hidden'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Current step content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderStep()}
        </motion.div>
      </div>
  );
};

export default NewContestPage;
