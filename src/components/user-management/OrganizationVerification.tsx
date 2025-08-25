import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Upload, 
  FileText, 
  AlertTriangle,
  Shield,
  Trash2,
  Plus,
  HelpCircle
} from 'lucide-react';
import { VerificationStatus, VerificationDocument } from '../../data/userModels';

interface OrganizationVerificationProps {
  verificationStatus: VerificationStatus;
  onSubmitVerification?: (documents: File[]) => void;
  onDeleteDocument?: (documentId: string) => void;
}

const OrganizationVerification: React.FC<OrganizationVerificationProps> = ({
  verificationStatus,
  onSubmitVerification,
  onDeleteDocument
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [documentType, setDocumentType] = useState<string>('business_registration');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      
      // Check file size (max 5MB per file)
      const oversizedFiles = selectedFiles.filter(file => file.size > 5 * 1024 * 1024);
      if (oversizedFiles.length > 0) {
        setUploadError('One or more files exceed the 5MB size limit');
        return;
      }
      
      // Check file type
      const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
      const invalidFiles = selectedFiles.filter(file => !validTypes.includes(file.type));
      if (invalidFiles.length > 0) {
        setUploadError('Only JPG, PNG, and PDF files are allowed');
        return;
      }
      
      setFiles([...files, ...selectedFiles]);
      setUploadError(null);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) {
      setUploadError('Please upload at least one document');
      return;
    }
    
    if (onSubmitVerification) {
      onSubmitVerification(files);
      setFiles([]);
    }
  };

  const getStatusIcon = (status: VerificationStatus['status']) => {
    switch (status) {
      case 'verified':
        return <CheckCircle size={24} className="text-success-500" />;
      case 'rejected':
        return <XCircle size={24} className="text-danger-500" />;
      case 'pending':
        return <Clock size={24} className="text-primary-500" />;
      default:
        return <Shield size={24} className="text-gray-400" />;
    }
  };

  const getStatusText = (status: VerificationStatus['status']) => {
    switch (status) {
      case 'verified':
        return 'Verified';
      case 'rejected':
        return 'Verification Rejected';
      case 'pending':
        return 'Verification Pending';
      default:
        return 'Not Verified';
    }
  };

  const getStatusDescription = (status: VerificationStatus['status']) => {
    switch (status) {
      case 'verified':
        return 'Your organization has been verified. You now have access to all verified organization features.';
      case 'rejected':
        return verificationStatus.rejectionReason || 'Your verification request was rejected. Please review the feedback and submit new documents.';
      case 'pending':
        return 'Your verification request is being reviewed. This process typically takes 1-3 business days.';
      default:
        return 'Verify your organization to unlock premium features and build trust with your audience.';
    }
  };

  const getDocumentStatusIcon = (status: VerificationDocument['status']) => {
    switch (status) {
      case 'approved':
        return <CheckCircle size={16} className="text-success-500" />;
      case 'rejected':
        return <XCircle size={16} className="text-danger-500" />;
      case 'pending':
        return <Clock size={16} className="text-primary-500" />;
      default:
        return null;
    }
  };

  const getDocumentTypeName = (type: string) => {
    switch (type) {
      case 'business_registration':
        return 'Business Registration';
      case 'tax_id':
        return 'Tax ID Document';
      case 'identity_proof':
        return 'Identity Proof';
      case 'address_proof':
        return 'Address Proof';
      case 'sports_affiliation':
        return 'Sports Affiliation Proof';
      default:
        return 'Other Document';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-card border border-gray-100 p-6 transition-all duration-300 hover:shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          {getStatusIcon(verificationStatus.status)}
          <h2 className="text-xl font-semibold text-gray-800 ml-2 transition-all duration-200">
            Organization Verification
          </h2>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-medium shadow-sm transition-all duration-200 ${
          verificationStatus.status === 'verified' ? 'bg-success-100 text-success-800' :
          verificationStatus.status === 'rejected' ? 'bg-danger-100 text-danger-800' :
          verificationStatus.status === 'pending' ? 'bg-primary-100 text-primary-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {getStatusText(verificationStatus.status)}
        </div>
      </div>

      <p className="text-gray-600 mb-6 transition-all duration-200">
        {getStatusDescription(verificationStatus.status)}
      </p>

      {/* Help Section */}
      <div className="mb-6">
        <button 
          onClick={() => setShowHelp(!showHelp)}
          className="flex items-center text-primary-600 hover:text-primary-700 transition-all duration-200"
        >
          <HelpCircle size={16} className="mr-1" />
          <span>{showHelp ? 'Hide verification information' : 'What documents do I need?'}</span>
        </button>
        
        {showHelp && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 p-4 bg-primary-50 rounded-lg text-sm shadow-sm transition-all duration-200"
          >
            <h4 className="font-medium text-gray-800 mb-2">Required Documents for Sports Organizations</h4>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li><span className="font-medium">Business Registration:</span> Official business registration certificate, articles of incorporation, or equivalent document.</li>
              <li><span className="font-medium">Sports Affiliation Proof:</span> Documentation showing affiliation with recognized sports leagues, associations, or governing bodies.</li>
              <li><span className="font-medium">Identity Proof:</span> Government-issued ID of the organization representative.</li>
            </ul>
            <p className="mt-3 text-gray-600">All documents must be clear, current, and in JPG, PNG, or PDF format (max 5MB each).</p>
          </motion.div>
        )}
      </div>

      {/* Document List */}
      {verificationStatus.documents && verificationStatus.documents.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-800 mb-3">Submitted Documents</h3>
          <div className="bg-gray-50 rounded-lg border border-gray-200 shadow-sm transition-all duration-200">
            <ul className="divide-y divide-gray-200">
              {verificationStatus.documents.map((document) => (
                <li key={document.id} className="p-4 flex items-center justify-between hover:bg-gray-100 transition-all duration-200">
                  <div className="flex items-center">
                    <FileText size={20} className="text-primary-500 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">{document.name}</p>
                      <p className="text-xs text-gray-500">
                        {getDocumentTypeName(document.type)} • Uploaded on {new Date(document.uploadDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="flex items-center mr-4">
                      {getDocumentStatusIcon(document.status)}
                      <span className={`ml-1 text-xs font-medium capitalize ${
                        document.status === 'approved' ? 'text-success-600' :
                        document.status === 'rejected' ? 'text-danger-600' :
                        'text-primary-600'
                      }`}>
                        {document.status}
                      </span>
                    </div>
                    
                    {document.status !== 'approved' && onDeleteDocument && (
                      <button
                        onClick={() => onDeleteDocument(document.id)}
                        className="text-gray-400 hover:text-danger-500 transition-all duration-200"
                        title="Delete document"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          {verificationStatus.status === 'rejected' && verificationStatus.rejectionReason && (
            <div className="mt-4 p-3 bg-danger-50 border border-danger-100 rounded-lg flex items-start shadow-sm transition-all duration-200">
              <AlertTriangle size={18} className="text-danger-500 mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-danger-800">Verification Rejected</p>
                <p className="text-sm text-danger-700 mt-1">{verificationStatus.rejectionReason}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Upload Form */}
      {verificationStatus.status !== 'verified' && verificationStatus.status !== 'pending' && (
        <form onSubmit={handleSubmit} className="border border-gray-200 rounded-xl p-5 shadow-sm transition-all duration-200">
          <h3 className="text-lg font-medium text-gray-800 mb-4 transition-all duration-200">
            {verificationStatus.status === 'rejected' ? 'Resubmit Verification Documents' : 'Submit Verification Documents'}
          </h3>
          
          <div className="mb-4">
            <label htmlFor="documentType" className="block text-sm font-medium text-gray-700 mb-1">
              Document Type
            </label>
            <select
              id="documentType"
              value={documentType}
              onChange={(e) => setDocumentType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
            >
              <option value="business_registration">Business Registration</option>
              <option value="tax_id">Tax ID Document</option>
              <option value="identity_proof">Identity Proof</option>
              <option value="address_proof">Address Proof</option>
              <option value="sports_affiliation">Sports Affiliation Proof</option>
            </select>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Upload Documents
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-300 transition-all duration-200">
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-primary-400" />
                <div className="flex text-sm text-gray-600">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-lg font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500 transition-all duration-200">
                    <span>Upload files</span>
                    <input
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      className="sr-only"
                      multiple
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={handleFileChange}
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  JPG, PNG, PDF up to 5MB each
                </p>
              </div>
            </div>
          </div>
          
          {uploadError && (
            <div className="mb-4 p-3 bg-danger-50 border border-danger-100 rounded-lg shadow-sm transition-all duration-200">
              <p className="text-sm text-danger-700">{uploadError}</p>
            </div>
          )}
          
          {files.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Selected Files</h4>
              <ul className="space-y-2">
                {files.map((file, index) => (
                  <li key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg shadow-sm transition-all duration-200">
                    <div className="flex items-center">
                      <FileText size={16} className="text-primary-500 mr-2" />
                      <span className="text-sm text-gray-700 truncate max-w-xs">{file.name}</span>
                      <span className="ml-2 text-xs text-gray-500">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="flex justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="flex items-center gap-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 shadow-sm transition-all duration-200"
              disabled={files.length === 0}
            >
              <Plus size={16} />
              <span>Submit for Verification</span>
            </motion.button>
          </div>
        </form>
      )}

      {/* Pending Message */}
      {verificationStatus.status === 'pending' && (
        <div className="bg-primary-50 border border-primary-100 rounded-lg p-4 flex items-start shadow-sm transition-all duration-200">
          <Clock size={20} className="text-primary-500 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-primary-800">Verification In Progress</p>
            <p className="text-sm text-primary-700 mt-1">
              Your documents are being reviewed by our team. This process typically takes 1-3 business days.
              You'll receive an email notification once the verification is complete.
            </p>
            <p className="text-sm text-primary-700 mt-2">
              Submitted on: {verificationStatus.submittedDate ? new Date(verificationStatus.submittedDate).toLocaleDateString() : 'N/A'}
            </p>
          </div>
        </div>
      )}

      {/* Verified Message */}
      {verificationStatus.status === 'verified' && (
        <div className="bg-success-50 border border-success-100 rounded-lg p-4 flex items-start shadow-sm transition-all duration-200">
          <CheckCircle size={20} className="text-success-500 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-success-800">Verification Complete</p>
            <p className="text-sm text-success-700 mt-1">
              Your organization has been successfully verified. You now have access to all verified organization features.
            </p>
            <p className="text-sm text-success-700 mt-2">
              Verified on: {verificationStatus.verifiedDate ? new Date(verificationStatus.verifiedDate).toLocaleDateString() : 'N/A'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrganizationVerification;
