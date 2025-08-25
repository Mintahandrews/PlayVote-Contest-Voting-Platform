import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Calendar, Info, Trophy, Award } from 'lucide-react';
import Button from '../../ui/Button';
import Input from '../../ui/Input';

interface ContestDetailsStepProps {
  formData: any;
  updateFormData: (data: any) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const schema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters' }).max(100),
  description: z.string().min(10, { message: 'Description must be at least 10 characters' }).max(1000),
  startDate: z.string().min(1, { message: 'Start date is required' }),
  endDate: z.string().min(1, { message: 'End date is required' }),
});

type FormData = z.infer<typeof schema>;

const ContestDetailsStep = ({ 
  formData, 
  updateFormData, 
  nextStep, 
  prevStep 
}: ContestDetailsStepProps) => {
  const { 
    register, 
    handleSubmit, 
    // control removed as it's unused
    formState: { errors, isSubmitting },
    watch
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: formData.title || '',
      description: formData.description || '',
      startDate: formData.startDate || '',
      endDate: formData.endDate || '',
    }
  });
  
  const onSubmit = (data: FormData) => {
    updateFormData(data);
    nextStep();
  };
  
  const watchDescription = watch('description');
  
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        <Trophy className="inline-block mr-2 text-amber-500" size={24} />
        Sports Contest Details
      </h2>
      <p className="text-gray-600 mb-6">
        Provide information about your sports competition
      </p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <Input
            type="text"
            label="Contest Title"
            placeholder="e.g., Slam Dunk of the Season 2025, MVP Race Finals"
            error={errors.title?.message}
            {...register('title')}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            rows={4}
            placeholder="Describe your sports contest (rules, voting criteria, prizes)..."
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.description 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-blue-500'
            } focus:border-transparent focus:outline-none focus:ring-2 transition-all duration-200`}
            {...register('description')}
          />
          {errors.description && (
            <p className="text-sm text-red-500 mt-1">{errors.description.message}</p>
          )}
          <div className="flex justify-between mt-1">
            <div className="text-xs text-gray-500 flex items-center">
              <Info size={12} className="mr-1" />
              Explain what sports fans should vote for and any rewards for winners
            </div>
            <div className="text-xs text-gray-500">
              {watchDescription?.length || 0}/1000 characters
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <div className="relative">
              <input
                type="date"
                className={`w-full px-4 py-2.5 rounded-lg border ${
                  errors.startDate 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                } focus:border-transparent focus:outline-none focus:ring-2 transition-all duration-200`}
                {...register('startDate')}
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                <Calendar size={16} />
              </div>
            </div>
            {errors.startDate && (
              <p className="text-sm text-red-500 mt-1">{errors.startDate.message}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <div className="relative">
              <input
                type="date"
                className={`w-full px-4 py-2.5 rounded-lg border ${
                  errors.endDate 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                } focus:border-transparent focus:outline-none focus:ring-2 transition-all duration-200`}
                {...register('endDate')}
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                <Calendar size={16} />
              </div>
            </div>
            {errors.endDate && (
              <p className="text-sm text-red-500 mt-1">{errors.endDate.message}</p>
            )}
          </div>
        </div>
        
        <div className="pt-4 mt-8 flex justify-between">
          <Button type="button" variant="outline" onClick={prevStep}>
            Back
          </Button>
          <Button 
            type="submit" 
            isLoading={isSubmitting}
            className="bg-amber-500 hover:bg-amber-600"
          >
            Continue to Next Step
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ContestDetailsStep;
