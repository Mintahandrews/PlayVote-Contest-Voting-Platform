import { useState } from 'react';
import { Share2, Copy, Check, Twitter, Facebook, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

interface ShareResultsProps {
  contestId: string;
  contestTitle: string;
}

const ShareResults = ({ contestId, contestTitle }: ShareResultsProps) => {
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Generate share URL
  const shareUrl = `${window.location.origin}/contests/${contestId}/results`;
  
  // Generate share text
  const shareText = `Check out the results for ${contestTitle} on VoteStash!`;
  
  // Handle copy to clipboard
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  // Social share handlers
  const handleTwitterShare = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
  };
  
  const handleFacebookShare = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
  };
  
  const handleLinkedInShare = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
  };
  
  const handleEmailShare = () => {
    window.open(`mailto:?subject=${encodeURIComponent(`VoteStash Results: ${contestTitle}`)}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`, '_blank');
  };

  return (
    <div className="relative">
      <Button
        onClick={() => setShowShareOptions(!showShareOptions)}
        variant="outline"
        className="flex items-center gap-2"
      >
        <Share2 size={16} />
        Share Results
      </Button>
      
      {showShareOptions && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-100 p-4 w-72 z-10"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-700">Share via</h3>
            <button 
              onClick={() => setShowShareOptions(false)}
              className="text-gray-400 hover:text-gray-500"
            >
              <span className="sr-only">Close</span>
              &times;
            </button>
          </div>
          
          <div className="grid grid-cols-4 gap-3 mb-4">
            <button
              onClick={handleTwitterShare}
              className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-gray-50"
            >
              <Twitter size={20} className="text-[#1DA1F2]" />
              <span className="text-xs mt-1 text-gray-600">Twitter</span>
            </button>
            <button
              onClick={handleFacebookShare}
              className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-gray-50"
            >
              <Facebook size={20} className="text-[#4267B2]" />
              <span className="text-xs mt-1 text-gray-600">Facebook</span>
            </button>
            <button
              onClick={handleLinkedInShare}
              className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-gray-50"
            >
              <Linkedin size={20} className="text-[#0077B5]" />
              <span className="text-xs mt-1 text-gray-600">LinkedIn</span>
            </button>
            <button
              onClick={handleEmailShare}
              className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-gray-50"
            >
              <Mail size={20} className="text-gray-600" />
              <span className="text-xs mt-1 text-gray-600">Email</span>
            </button>
          </div>
          
          <div className="relative">
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 p-2 text-sm text-gray-600 bg-gray-50 focus:outline-none"
              />
              <button
                onClick={handleCopy}
                className="p-2 bg-amber-50 hover:bg-amber-100 transition-colors"
              >
                {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} className="text-amber-600" />}
              </button>
            </div>
            {copied && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute -top-8 right-0 bg-green-100 text-green-800 text-xs px-2 py-1 rounded"
              >
                Copied!
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ShareResults;
