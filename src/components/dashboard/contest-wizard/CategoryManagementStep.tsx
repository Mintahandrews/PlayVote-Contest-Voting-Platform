import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pen, Plus, Trash2, Award, Medal, Flag, Users } from 'lucide-react';
import Button from '../../ui/Button';
import Input from '../../ui/Input';

interface Division {
  id: string;
  name: string;
  description: string;
}

interface CategoryManagementStepProps {
  formData: any;
  updateFormData: (data: any) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const CategoryManagementStep = ({ 
  formData, 
  updateFormData, 
  nextStep, 
  prevStep 
}: CategoryManagementStepProps) => {
  const [categories, setCategories] = useState<Division[]>(formData.categories || []);
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [errors, setErrors] = useState({ name: '', description: '' });
  
  const addCategory = () => {
    if (!validateCategory()) return;
    
    const division: Division = {
      id: Math.random().toString(36).substring(2, 9),
      name: newCategory.name,
      description: newCategory.description,
    };
    
    setCategories([...categories, division]);
    setNewCategory({ name: '', description: '' });
    setErrors({ name: '', description: '' });
  };
  
  const updateCategory = () => {
    if (!validateCategory() || !editingCategory) return;
    
    setCategories(categories.map(category => 
      category.id === editingCategory 
        ? { ...category, name: newCategory.name, description: newCategory.description }
        : category
    ));
    
    setNewCategory({ name: '', description: '' });
    setEditingCategory(null);
    setErrors({ name: '', description: '' });
  };
  
  const editCategory = (division: Division) => {
    setNewCategory({ name: division.name, description: division.description });
    setEditingCategory(division.id);
  };
  
  const deleteCategory = (id: string) => {
    setCategories(categories.filter(category => category.id !== id));
    if (editingCategory === id) {
      setEditingCategory(null);
      setNewCategory({ name: '', description: '' });
    }
  };
  
  const validateCategory = () => {
    const newErrors = { name: '', description: '' };
    let isValid = true;
    
    if (!newCategory.name.trim()) {
      newErrors.name = 'Division name is required';
      isValid = false;
    }
    
    if (!newCategory.description.trim()) {
      newErrors.description = 'Division description is required';
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };
  
  const handleContinue = () => {
    updateFormData({ categories });
    nextStep();
  };
  
  if (!formData.hasCategories) {
    // Skip this step if no categories are used
    handleContinue();
    return null;
  }
  
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        <Award className="inline-block mr-2 text-amber-500" size={24} />
        Division Management
      </h2>
      <p className="text-gray-600 mb-6">
        Create divisions for organizing your sports contest entries
      </p>
      
      <div className="space-y-6">
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            {editingCategory ? 'Edit Division' : 'Add New Division'}
          </h3>
          <div className="space-y-3">
            <Input
              type="text"
              label="Division Name"
              placeholder="e.g., Basketball, Football, MVP Candidates"
              value={newCategory.name}
              onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
              error={errors.name}
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                rows={2}
                placeholder="Describe this division (e.g., 'All basketball highlights', 'Quarterback plays only')..."
                className={`w-full px-4 py-2.5 rounded-lg border ${
                  errors.description 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                } focus:border-transparent focus:outline-none focus:ring-2 transition-all duration-200`}
                value={newCategory.description}
                onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
              />
              {errors.description && (
                <p className="text-sm text-red-500 mt-1">{errors.description}</p>
              )}
            </div>
            
            <div className="flex justify-end">
              {editingCategory ? (
                <div className="space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setEditingCategory(null);
                      setNewCategory({ name: '', description: '' });
                      setErrors({ name: '', description: '' });
                    }}
                  >
                    Cancel
                  </Button>
                  <Button onClick={updateCategory} className="bg-amber-500 hover:bg-amber-600">
                    Update Division
                  </Button>
                </div>
              ) : (
                <Button onClick={addCategory} className="bg-amber-500 hover:bg-amber-600">
                  <Plus size={16} className="mr-1" /> Add Division
                </Button>
              )}
            </div>
          </div>
        </div>
        
        {categories.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Contest Divisions</h3>
            <ul className="space-y-2">
              {categories.map((category) => (
                <motion.li
                  key={category.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center bg-white rounded-lg border p-3 ${
                    editingCategory === category.id ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200'
                  }`}
                >
                  <div className="text-amber-500 mr-2">
                    {getDivisionIcon(category.id)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">{category.name}</p>
                    <p className="text-sm text-gray-500 truncate">{category.description}</p>
                  </div>
                  <div className="flex space-x-2 ml-3">
                    <button
                      className="text-gray-400 hover:text-blue-600"
                      onClick={() => editCategory(category)}
                    >
                      <Pen size={16} />
                    </button>
                    <button
                      className="text-gray-400 hover:text-red-600"
                      onClick={() => deleteCategory(category.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        )}
      </div>
      
      <div className="mt-8 flex justify-between">
        <Button type="button" variant="outline" onClick={prevStep}>
          Back
        </Button>
        <Button 
          type="button" 
          onClick={handleContinue}
          disabled={categories.length === 0}
          className="bg-amber-500 hover:bg-amber-600"
        >
          Continue to Next Step
        </Button>
      </div>
    </div>
  );
};

const DivisionIcon = ({ size, className }: { size: number, className?: string }) => (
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
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

// Randomly select an icon for each division
const getDivisionIcon = (id: string) => {
  const icons = [Medal, Flag, Users, Award];
  const hash = id.split('').reduce((a, b) => {
    return a + b.charCodeAt(0);
  }, 0);
  
  const IconComponent = icons[hash % icons.length];
  return <IconComponent size={18} />;
};

export default CategoryManagementStep;
