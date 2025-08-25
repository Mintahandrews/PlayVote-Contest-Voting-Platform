import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { AlertTriangle, FileCheck, FilePlus, Upload, X, Video, Image } from 'lucide-react';
import Button from '../../ui/Button';

interface MediaUploadStepProps {
  formData: any;
  updateFormData: (data: any) => void;
  nextStep: () => void;
  prevStep: () => void;
}

interface MediaFile {
  id: string;
  file: File;
  preview: string;
  name: string;
  size: number;
  type: string;
  progress: number;
  status: 'uploading' | 'success' | 'error';
  error?: string;
}

const MediaUploadStep = ({ 
  formData, 
  updateFormData, 
  nextStep, 
  prevStep 
}: MediaUploadStepProps) => {
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>(formData.media || []);
  const [dragOver, setDragOver] = useState(false);
  
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles = acceptedFiles.map(file => {
      // Create a preview URL for the file
      const preview = URL.createObjectURL(file);
      
      // Simulate upload process
      const mediaFile: MediaFile = {
        id: Math.random().toString(36).substring(2, 9),
        file,
        preview,
        name: file.name,
        size: file.size,
        type: file.type,
        progress: 0,
        status: 'uploading'
      };
      
      // Simulate upload progress
      const interval = setInterval(() => {
        setMediaFiles(prev => {
          const updatedFiles = [...prev];
          const fileIndex = updatedFiles.findIndex(f => f.id === mediaFile.id);
          
          if (fileIndex !== -1) {
            const file = updatedFiles[fileIndex];
            if (file.progress < 100) {
              file.progress += 10;
              if (file.progress >= 100) {
                file.status = 'success';
                clearInterval(interval);
              }
            }
          }
          
          return updatedFiles;
        });
      }, 300);
      
      return mediaFile;
    });
    
    setMediaFiles(prev => [...prev, ...newFiles]);
  }, []);
  
  const removeFile = (id: string) => {
    setMediaFiles(prev => {
      const updatedFiles = prev.filter(file => file.id !== id);
      return updatedFiles;
    });
  };
  
  const handleContinue = () => {
    const successfulFiles = mediaFiles.filter(file => file.status === 'success');
    updateFormData({ media: successfulFiles });
    nextStep();
  };
  
  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragAccept,
    isDragReject
  } = useDropzone({
    onDragEnter: () => setDragOver(true),
    onDragLeave: () => setDragOver(false),
    onDrop: (files) => {
      setDragOver(false);
      onDrop(files);
    },
    accept: formData.mediaType === 'video' 
      ? { 'video/*': ['.mp4', '.mov', '.avi', '.webm'] }
      : { 'image/*': ['.jpeg', '.jpg', '.png', '.gif'] }
  });
  
  const getFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        {formData.mediaType === 'video' ? 
          <Video className="inline-block mr-2 text-amber-500" size={24} /> : 
          <Image className="inline-block mr-2 text-amber-500" size={24} />}
        Upload {formData.mediaType === 'video' ? 'Play Highlights' : 'Action Shots'}
      </h2>
      <p className="text-gray-600 mb-6">
        Upload {formData.mediaType === 'video' ? 'sports highlight videos' : 'sports action photos'} for your contest
      </p>
      
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragOver
            ? 'border-amber-500 bg-amber-50'
            : isDragAccept
            ? 'border-green-500 bg-green-50'
            : isDragReject
            ? 'border-red-500 bg-red-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <input {...getInputProps()} />
        <div className="space-y-3">
          <div className="flex justify-center">
            <Upload size={40} className={`${
              dragOver || isDragAccept ? 'text-amber-500' : 'text-gray-400'
            }`} />
          </div>
          <h3 className="text-lg font-medium text-gray-900">
            {isDragActive
              ? `Drop ${formData.mediaType === 'video' ? 'highlight videos' : 'action photos'} here`
              : `Drag & drop ${formData.mediaType === 'video' ? 'highlight videos' : 'action photos'} or click to browse`}
          </h3>
          <p className="text-sm text-gray-500">
            {formData.mediaType === 'video'
              ? 'Supports MP4, MOV, AVI, WEBM (max 100MB) - Best for sports highlights'
              : 'Supports JPEG, PNG, GIF (max 10MB) - Best for sports action shots'}
          </p>
        </div>
      </div>
      
      {mediaFiles.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            {formData.mediaType === 'video' ? 'Uploaded Highlight Videos' : 'Uploaded Action Shots'}
          </h3>
          <ul className="space-y-3">
            {mediaFiles.map((file) => (
              <motion.li
                key={file.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-50 rounded-lg p-3 flex items-center"
              >
                <div className="h-12 w-12 rounded bg-gray-200 overflow-hidden flex-shrink-0">
                  {file.type.startsWith('image/') ? (
                    <img src={file.preview} alt={file.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center bg-amber-100 text-amber-500">
                      <Video size={24} />
                    </div>
                  )}
                </div>
                <div className="ml-3 flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <span>{getFileSize(file.size)}</span>
                    <span className="mx-1">•</span>
                    <span>
                      {file.status === 'uploading' && `Uploading ${file.progress}%`}
                      {file.status === 'success' && 'Upload complete'}
                      {file.status === 'error' && file.error}
                    </span>
                  </div>
                  
                  {file.status === 'uploading' && (
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                      <div 
                        className="bg-amber-600 h-1.5 rounded-full" 
                        style={{ width: `${file.progress}%` }}
                      ></div>
                    </div>
                  )}
                </div>
                
                <div className="ml-3 flex-shrink-0">
                  {file.status === 'success' ? (
                    <div className="text-green-500">
                      <FileCheck size={18} />
                    </div>
                  ) : file.status === 'error' ? (
                    <div className="text-red-500">
                      <AlertTriangle size={18} />
                    </div>
                  ) : (
                    <button
                      className="text-gray-400 hover:text-gray-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(file.id);
                      }}
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      )}
      
      <div className="mt-8 flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={mediaFiles.length === 0 || mediaFiles.some(file => file.status === 'uploading')}
          className="bg-amber-500 hover:bg-amber-600"
        >
          Continue to Next Step
        </Button>
      </div>
    </div>
  );
};

export default MediaUploadStep;
