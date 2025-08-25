import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import AuthLayout from './AuthLayout';

const VerifyEmailPage = () => {
  return (
    <AuthLayout 
      title="Verify your email"
      subtitle="We've sent a verification link to your email address"
      showBackLink={false}
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Mail size={32} className="text-blue-600" />
        </motion.div>
        
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <p className="text-blue-800 text-sm">
            Check your inbox for a verification link. If you don't see it, check your spam folder.
          </p>
        </div>
        
        <div className="space-y-4">
          <Button variant="outline" fullWidth>
            Resend verification email
          </Button>
          
          <Link to="/auth/login">
            <Button variant="ghost" fullWidth>
              Back to login
            </Button>
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default VerifyEmailPage;
