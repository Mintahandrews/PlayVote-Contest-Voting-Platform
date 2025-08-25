import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  ThumbsUp, 
  Share2, 
  Trophy, 
  ChevronLeft, 
  ChevronRight,
  DollarSign,
  Flag,
  X,
  CreditCard,
  Check,
  ArrowLeft
} from 'lucide-react';
import { activeContests, relatedContests, Contest, Contestant } from '../data/contestsData';
import Button from '../components/ui/Button';

const ContestDetailPage = () => {
  const { contestId } = useParams<{ contestId: string }>();
  const navigate = useNavigate();
  const [contest, setContest] = useState<Contest | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedContestant, setSelectedContestant] = useState<Contestant | null>(null);
  const [showVoteModal, setShowVoteModal] = useState(false);
  const [voteCount, setVoteCount] = useState(1);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [related, setRelated] = useState<Contest[]>([]);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    expiry: '',
    cvc: '',
    isValid: false
  });
  const [formErrors, setFormErrors] = useState({
    cardNumber: '',
    expiry: '',
    cvc: ''
  });
  const [shareSuccess, setShareSuccess] = useState(false);
  const [shareError, setShareError] = useState(false);
  
  useEffect(() => {
    // Simulate API fetch
    setLoading(true);
    setTimeout(() => {
      const foundContest = activeContests.find(c => c.id === contestId);
      if (foundContest) {
        setContest(foundContest);
        setRelated(relatedContests(foundContest.id));
        
        // Set active tab to first division if contest has divisions
        if (foundContest.hasDivisions && foundContest.divisions && foundContest.divisions.length > 0) {
          setActiveTab(foundContest.divisions[0].id);
        }
      }
      setLoading(false);
    }, 500);
  }, [contestId]);
  
  const handleVoteClick = (contestant: Contestant) => {
    setSelectedContestant(contestant);
    setVoteCount(1);
    setShowVoteModal(true);
  };
  
  const handleVoteSubmit = () => {
    if (contest?.isPaid) {
      setShowVoteModal(false);
      setShowPaymentModal(true);
    } else {
      // Handle free vote submission
      submitVote();
    }
  };
  
  const validatePaymentForm = () => {
    let valid = true;
    const errors = {
      cardNumber: '',
      expiry: '',
      cvc: ''
    };
    
    // Validate card number (16 digits, spaces allowed)
    const cardNumberClean = paymentForm.cardNumber.replace(/\s+/g, '');
    if (!cardNumberClean || cardNumberClean.length !== 16 || !/^\d+$/.test(cardNumberClean)) {
      errors.cardNumber = 'Please enter a valid 16-digit card number';
      valid = false;
    }
    
    // Validate expiry (MM/YY format)
    if (!paymentForm.expiry || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(paymentForm.expiry)) {
      errors.expiry = 'Please enter a valid expiry date (MM/YY)';
      valid = false;
    } else {
      // Check if the expiry date is in the future
      const [month, year] = paymentForm.expiry.split('/');
      const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
      const currentDate = new Date();
      if (expiryDate < currentDate) {
        errors.expiry = 'Card has expired';
        valid = false;
      }
    }
    
    // Validate CVC (3-4 digits)
    if (!paymentForm.cvc || !/^\d{3,4}$/.test(paymentForm.cvc)) {
      errors.cvc = 'Please enter a valid CVC (3-4 digits)';
      valid = false;
    }
    
    setFormErrors(errors);
    setPaymentForm(prev => ({ ...prev, isValid: valid }));
    return valid;
  };
  
  const handlePaymentSubmit = () => {
    if (!validatePaymentForm()) return;
    
    setProcessingPayment(true);
    // Simulate payment processing
    setTimeout(() => {
      setProcessingPayment(false);
      setPaymentSuccess(true);
      
      // Simulate API call to submit vote after payment
      setTimeout(() => {
        submitVote();
        setShowPaymentModal(false);
        setPaymentSuccess(false);
        // Reset payment form
        setPaymentForm({
          cardNumber: '',
          expiry: '',
          cvc: '',
          isValid: false
        });
      }, 1500);
    }, 2000);
  };
  
  const submitVote = () => {
    if (!contest || !selectedContestant) return;
    
    // Update local state to reflect vote
    const updatedContestants = contest.contestants.map(c => {
      if (c.id === selectedContestant.id) {
        return { ...c, votes: c.votes + voteCount };
      }
      return c;
    });
    
    const updatedContest = { 
      ...contest, 
      contestants: updatedContestants,
      totalVotes: contest.totalVotes + voteCount
    };
    
    setContest(updatedContest);
    setShowVoteModal(false);
  };
  
  const getTimeRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    
    if (diff <= 0) return 'Contest ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) {
      return `${days} days, ${hours} hours remaining`;
    }
    if (hours > 0) {
      return `${hours} hours, ${minutes} minutes remaining`;
    }
    return `${minutes} minutes remaining`;
  };
  
  const handleShare = async () => {
    setShareSuccess(false);
    setShareError(false);
    
    const shareData = {
      title: contest?.title || 'Check out this contest on VoteStash',
      text: `Vote on ${contest?.title || 'this amazing sports contest'} on VoteStash!`,
      url: window.location.href,
    };
    
    if ('share' in navigator) {
      try {
        await navigator.share(shareData);
        setShareSuccess(true);
        setTimeout(() => setShareSuccess(false), 3000);
      } catch (error: any) {
        console.error('Error sharing:', error);
        // Only show error if it's not an AbortError (user cancelled)
        if (error.name !== 'AbortError') {
          setShareError(true);
          setTimeout(() => setShareError(false), 3000);
        }
      }
    } else {
      // Fallback for browsers that don't support the Web Share API
      try {
        // Check if clipboard API is available
        // Use type assertion to handle clipboard API
        const nav = navigator as Navigator & { clipboard?: { writeText(text: string): Promise<void> } };
        if (nav && nav.clipboard) {
          await nav.clipboard.writeText(window.location.href);
          setShareSuccess(true);
          setTimeout(() => setShareSuccess(false), 3000);
        } else {
          // Fallback for browsers without clipboard API
          const textArea = document.createElement('textarea');
          textArea.value = window.location.href;
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
          setShareSuccess(true);
          setTimeout(() => setShareSuccess(false), 3000);
        }
      } catch (error) {
        console.error('Failed to copy:', error);
        setShareError(true);
        setTimeout(() => setShareError(false), 3000);
      }
    }
  };
  
  const filteredContestants = contest?.hasDivisions && activeTab
    ? contest.contestants.filter(contestant => contestant.divisionId === activeTab)
    : contest?.contestants || [];
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-amber-600 animate-spin"></div>
      </div>
    );
  }
  
  if (!contest) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Contest Not Found</h2>
        <p className="text-gray-600 mb-6">The contest you're looking for doesn't exist or has been removed.</p>
        <Button onClick={() => navigate('/contests')}>
          <ArrowLeft size={16} className="mr-2" />
          Back to Contests
        </Button>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Contest Header */}
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <Link 
                to="/contests" 
                className="inline-flex items-center text-white/90 hover:text-white mb-4"
              >
                <ArrowLeft size={16} className="mr-1" />
                <span>Back to contests</span>
              </Link>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">{contest.title}</h1>
              <p className="text-white/90 max-w-2xl">{contest.description}</p>
            </div>
            
            <div className="mt-6 md:mt-0 flex flex-col items-start md:items-end">
              <div className="flex items-center mb-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Clock size={16} className="mr-2" />
                <span>{getTimeRemaining(contest.endDate)}</span>
              </div>
              
              <div className="flex space-x-3">
                <div className="relative">
                  <Button 
                    onClick={handleShare}
                    variant="outline" 
                    className="border-white/30 text-white hover:bg-white/20"
                  >
                    <Share2 size={16} className="mr-2" />
                    Share
                  </Button>
                  
                  {shareSuccess && (
                    <div className="absolute top-full mt-2 right-0 bg-green-100 text-green-800 text-xs rounded py-1 px-2 whitespace-nowrap z-10">
                      {('share' in navigator) ? 'Shared successfully!' : 'Link copied to clipboard!'}
                    </div>
                  )}
                  
                  {shareError && (
                    <div className="absolute top-full mt-2 right-0 bg-red-100 text-red-800 text-xs rounded py-1 px-2 whitespace-nowrap z-10">
                      {('share' in navigator) ? 'Failed to share' : 'Failed to copy link'}
                    </div>
                  )}
                </div>
                
                <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                  <ThumbsUp size={16} className="mr-2" />
                  <span>{contest.totalVotes.toLocaleString()} votes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Contest Info Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <div className="flex items-center">
              <Trophy size={16} className="mr-1.5 text-amber-500" />
              <span className="font-medium">{contest.contestType === 'mvp' ? 'MVP Contest' : 'All-Star Selection'}</span>
            </div>
            
            <div className="flex items-center">
              <Calendar size={16} className="mr-1.5 text-amber-500" />
              <span>
                {new Date(contest.startDate).toLocaleDateString()} - {new Date(contest.endDate).toLocaleDateString()}
              </span>
            </div>
            
            {contest.isPaid && (
              <div className="flex items-center">
                <DollarSign size={16} className="mr-1.5 text-amber-500" />
                <span>${contest.pricePerVote} per vote</span>
              </div>
            )}
            
            {contest.hasDivisions && (
              <div className="flex items-center">
                <Flag size={16} className="mr-1.5 text-amber-500" />
                <span>{contest.divisions?.length || 0} divisions</span>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Division Tabs */}
            {contest.hasDivisions && contest.divisions && (
              <div className="mb-6">
                <div className="flex overflow-x-auto space-x-2 pb-2">
                  {contest.divisions.map((division) => (
                    <button
                      key={division.id}
                      onClick={() => setActiveTab(division.id)}
                      className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                        activeTab === division.id
                          ? 'bg-amber-500 text-white'
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {division.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Contestants */}
            <div className="space-y-6">
              {filteredContestants.map((contestant) => (
                <motion.div
                  key={contestant.id}
                  className="bg-white rounded-lg shadow-sm overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative">
                    {contestant.media[0].type === 'video' ? (
                      <div className="aspect-video bg-gray-100">
                        <video
                          src={contestant.media[0].url}
                          poster={contestant.media[0].thumbnail}
                          controls
                          preload="metadata"
                          playsInline
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Fallback to thumbnail if video fails to load
                            const target = e.target as HTMLVideoElement;
                            if (target.poster) {
                              target.style.display = 'none';
                              const img = document.createElement('img');
                              img.src = target.poster;
                              img.className = 'w-full h-full object-cover';
                              img.alt = contestant.name;
                              target.parentNode?.appendChild(img);
                            }
                          }}
                        >
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    ) : (
                      <div className="aspect-video bg-gray-100">
                        <img
                          src={contestant.media[0].url || contestant.media[0].thumbnail}
                          alt={contestant.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{contestant.name}</h3>
                        <p className="text-gray-600">{contestant.team}</p>
                      </div>
                      
                      <div className="mt-4 sm:mt-0 flex items-center space-x-4">
                        <div className="flex items-center text-amber-600">
                          <ThumbsUp size={18} className="mr-1.5" />
                          <span className="font-semibold">{contestant.votes.toLocaleString()}</span>
                        </div>
                        
                        <Button 
                          onClick={() => handleVoteClick(contestant)}
                          className="bg-amber-500 hover:bg-amber-600"
                        >
                          Vote Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contest Stats */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Contest Stats</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Votes</span>
                  <span className="font-medium">{contest.totalVotes.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Contestants</span>
                  <span className="font-medium">{contest.contestants.length}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Voting Type</span>
                  <span className="font-medium">{contest.isPaid ? 'Premium' : 'Free'}</span>
                </div>
                
                {contest.isPaid && (
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Price Per Vote</span>
                    <span className="font-medium">${contest.pricePerVote}</span>
                  </div>
                )}
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">End Date</span>
                  <span className="font-medium">{new Date(contest.endDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            
            {/* Related Contests */}
            {related.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Related Contests</h3>
                
                <div className="space-y-4">
                  {related.map((relatedContest) => (
                    <Link 
                      key={relatedContest.id} 
                      to={`/contests/${relatedContest.id}`}
                      className="block group"
                    >
                      <div className="flex space-x-3">
                        <div className="flex-shrink-0 w-16 h-16 rounded-md overflow-hidden">
                          <img 
                            src={relatedContest.thumbnail} 
                            alt={relatedContest.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-900 group-hover:text-amber-600 transition-colors line-clamp-2">
                            {relatedContest.title}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {relatedContest.totalVotes.toLocaleString()} votes
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Vote Modal */}
      <AnimatePresence>
        {showVoteModal && selectedContestant && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div 
              className="bg-white rounded-lg shadow-lg max-w-md w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex justify-between items-center border-b p-4">
                <h3 className="font-semibold text-gray-900">Vote for {selectedContestant.name}</h3>
                <button 
                  onClick={() => setShowVoteModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-center mb-6">
                  <button 
                    onClick={() => setVoteCount(Math.max(1, voteCount - 1))}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200"
                    disabled={voteCount <= 1}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  
                  <div className="mx-6 text-center">
                    <div className="text-3xl font-bold text-gray-900">{voteCount}</div>
                    <div className="text-sm text-gray-500">
                      {voteCount === 1 ? 'Vote' : 'Votes'}
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setVoteCount(voteCount + 1)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
                
                {contest.isPaid && (
                  <div className="bg-amber-50 rounded-lg p-3 mb-4 text-center">
                    <p className="text-amber-800 font-medium">
                      Total: ${(voteCount * (contest.pricePerVote || 0)).toFixed(2)}
                    </p>
                    <p className="text-xs text-amber-700 mt-1">
                      ${contest.pricePerVote} per vote
                    </p>
                  </div>
                )}
                
                <Button 
                  onClick={handleVoteSubmit}
                  className="w-full bg-amber-500 hover:bg-amber-600"
                >
                  {contest.isPaid ? 'Continue to Payment' : 'Submit Vote'}
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && selectedContestant && contest.isPaid && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div 
              className="bg-white rounded-lg shadow-lg max-w-md w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex justify-between items-center border-b p-4">
                <h3 className="font-semibold text-gray-900">Complete Payment</h3>
                <button 
                  onClick={() => {
                    if (!processingPayment && !paymentSuccess) {
                      setShowPaymentModal(false);
                    }
                  }}
                  className="text-gray-400 hover:text-gray-600"
                  disabled={processingPayment || paymentSuccess}
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-4">
                {paymentSuccess ? (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Payment Successful!</h3>
                    <p className="text-gray-600 mb-2">
                      Your vote for {selectedContestant.name} has been recorded.
                    </p>
                    <p className="text-sm text-gray-500">
                      Thank you for supporting this contest.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Contestant:</span>
                        <span className="font-medium">{selectedContestant.name}</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Votes:</span>
                        <span className="font-medium">{voteCount}</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Price per vote:</span>
                        <span className="font-medium">${contest.pricePerVote}</span>
                      </div>
                      <div className="flex justify-between font-semibold">
                        <span>Total:</span>
                        <span>${(voteCount * (contest.pricePerVote || 0)).toFixed(2)}</span>
                      </div>
                    </div>
                    
                    {processingPayment ? (
                      <div className="text-center py-6">
                        <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-amber-600 animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-600">Processing payment...</p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-4 mb-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Card Number
                            </label>
                            <div className="relative">
                              <input 
                                type="text" 
                                placeholder="1234 5678 9012 3456"
                                value={paymentForm.cardNumber}
                                onChange={(e) => {
                                  // Format card number with spaces every 4 digits
                                  const value = e.target.value.replace(/\D/g, '');
                                  const formattedValue = value
                                    .replace(/(.{4})/g, '$1 ')
                                    .trim();
                                  setPaymentForm(prev => ({ ...prev, cardNumber: formattedValue }));
                                }}
                                maxLength={19} // 16 digits + 3 spaces
                                className={`w-full px-3 py-2 border ${formErrors.cardNumber ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-amber-500 focus:border-amber-500`}
                              />
                              {formErrors.cardNumber && (
                                <p className="text-red-500 text-xs mt-1">{formErrors.cardNumber}</p>
                              )}
                              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                <CreditCard size={18} className="text-gray-400" />
                              </div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Expiry Date
                              </label>
                              <input 
                                type="text" 
                                placeholder="MM/YY"
                                value={paymentForm.expiry}
                                onChange={(e) => {
                                  let value = e.target.value.replace(/\D/g, '');
                                  if (value.length > 2) {
                                    value = value.substring(0, 2) + '/' + value.substring(2, 4);
                                  }
                                  setPaymentForm(prev => ({ ...prev, expiry: value }));
                                }}
                                maxLength={5} // MM/YY format
                                className={`w-full px-3 py-2 border ${formErrors.expiry ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-amber-500 focus:border-amber-500`}
                              />
                              {formErrors.expiry && (
                                <p className="text-red-500 text-xs mt-1">{formErrors.expiry}</p>
                              )}
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                CVC
                              </label>
                              <input 
                                type="text" 
                                placeholder="123"
                                value={paymentForm.cvc}
                                onChange={(e) => {
                                  const value = e.target.value.replace(/\D/g, '');
                                  setPaymentForm(prev => ({ ...prev, cvc: value }));
                                }}
                                maxLength={4}
                                className={`w-full px-3 py-2 border ${formErrors.cvc ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-amber-500 focus:border-amber-500`}
                              />
                              {formErrors.cvc && (
                                <p className="text-red-500 text-xs mt-1">{formErrors.cvc}</p>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          onClick={handlePaymentSubmit}
                          className="w-full bg-amber-500 hover:bg-amber-600"
                        >
                          Pay ${(voteCount * (contest.pricePerVote || 0)).toFixed(2)}
                        </Button>
                        
                        <p className="text-xs text-gray-500 text-center mt-4">
                          Your payment is secure and encrypted. By proceeding, you agree to our Terms of Service.
                        </p>
                      </>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContestDetailPage;
