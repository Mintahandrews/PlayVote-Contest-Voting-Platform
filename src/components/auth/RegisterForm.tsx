import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Check, Eye, EyeOff } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';

type OrganizationType = 'team' | 'league' | 'association' | 'other';

const RegisterForm = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    organizationName: '',
    organizationType: '' as OrganizationType,
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
    name: '',
    organizationName: '',
    organizationType: '',
    agreeToTerms: '',
    general: ''
  });

  const organizationTypes = [
    { value: 'team', label: 'Team' },
    { value: 'league', label: 'League' },
    { value: 'association', label: 'Association' },
    { value: 'other', label: 'Other' },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      email: '',
      password: '',
      name: '',
      organizationName: '',
      organizationType: '',
      agreeToTerms: '',
      general: ''
    };
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (!formData.name) {
      newErrors.name = 'Full name is required';
    }
    
    if (!formData.organizationName) {
      newErrors.organizationName = 'Organization name is required';
    }
    
    if (!formData.organizationType) {
      newErrors.organizationType = 'Please select your organization type';
    }
    
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }
    
    setErrors(newErrors);
    
    return !Object.values(newErrors).some(error => error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Normally we'd handle real registration here
      setIsLoading(false);
      navigate('/auth/verify-email');
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errors.general && (
        <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
          {errors.general}
        </div>
      )}
      
      <div className="grid grid-cols-1 gap-6">
        <div>
          <Input
            type="text"
            name="name"
            label="Full Name"
            placeholder="John Smith"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            autoComplete="name"
            required
          />
        </div>
        
        <div>
          <Input
            type="email"
            name="email"
            label="Email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
            required
          />
        </div>
        
        <div>
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              name="password"
              label="Password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          
          <div className="mt-2 space-y-1">
            <p className="text-xs text-gray-500">Password must contain:</p>
            <div className="flex items-center text-xs text-gray-600">
              <Check size={12} className={`mr-1 ${formData.password.length >= 8 ? 'text-green-500' : 'text-gray-300'}`} />
              <span>At least 8 characters</span>
            </div>
          </div>
        </div>
        
        <div>
          <Input
            type="text"
            name="organizationName"
            label="Organization Name"
            placeholder="e.g., Denver Broncos"
            value={formData.organizationName}
            onChange={handleChange}
            error={errors.organizationName}
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Organization Type
          </label>
          <select
            name="organizationType"
            value={formData.organizationType}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.organizationType ? 'border-red-500' : 'border-gray-300'
            } focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200`}
            required
          >
            <option value="" disabled>
              Select your organization type
            </option>
            {organizationTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {errors.organizationType && (
            <p className="text-sm text-red-500 mt-1">{errors.organizationType}</p>
          )}
        </div>
        
        <div>
          <div className="flex items-start">
            <input
              type="checkbox"
              name="agreeToTerms"
              id="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="agreeToTerms" className="ml-2 text-sm text-gray-600">
              I agree to the{' '}
              <Link to="/terms" className="text-blue-600 hover:text-blue-800">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-blue-600 hover:text-blue-800">
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.agreeToTerms && (
            <p className="text-sm text-red-500 mt-1">{errors.agreeToTerms}</p>
          )}
        </div>
      </div>
      
      <Button type="submit" fullWidth isLoading={isLoading}>
        Sign Up
      </Button>
      
      <div className="text-center text-sm text-gray-600">
        Already have an account?{' '}
        <Link to="/auth/login" className="text-blue-600 hover:text-blue-800 font-medium">
          Log in
        </Link>
      </div>
    </form>
  );
};

export default RegisterForm;
