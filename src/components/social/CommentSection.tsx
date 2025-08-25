import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import socialFeaturesService from '../../services/SocialFeaturesService';
import { Comment } from '../../services/OfflineDBService';

interface CommentSectionProps {
  contestId: string;
  contestantId?: string;
  className?: string;
}

const CommentSection: React.FC<CommentSectionProps> = ({ contestId, contestantId, className = '' }) => {
  const { t } = useLanguage();
  const { isDarkMode, animations } = useTheme();
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'popular'>('newest');
  const commentInputRef = useRef<HTMLTextAreaElement>(null);
  
  // Animation settings based on user preference
  const animationEnabled = animations !== 'none';
  const reducedMotion = animations === 'reduced';
  
  // Load comments
  useEffect(() => {
    const loadComments = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const loadedComments = await socialFeaturesService.getComments({
          contestId,
          contestantId,
          sortBy
        });
        
        setComments(loadedComments);
      } catch (err) {
        setError(t('comments.load_error'));
        console.error('Error loading comments:', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadComments();
  }, [contestId, contestantId, sortBy, t]);
  
  // Handle comment submission
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    try {
      const comment = await socialFeaturesService.postComment({
        userId: 'current-user', // Would come from auth context in a real app
        userName: 'Current User', // Would come from auth context in a real app
        contestId,
        contestantId,
        parentCommentId: replyTo || undefined,
        content: newComment
      });
      
      // Add new comment to the list
      setComments(prev => [comment, ...prev]);
      
      // Clear input and reset reply state
      setNewComment('');
      setReplyTo(null);
    } catch (err) {
      setError(t('comments.post_error'));
      console.error('Error posting comment:', err);
    }
  };
  
  // Handle reply to comment
  const handleReplyClick = (commentId: string) => {
    setReplyTo(commentId);
    
    // Focus the comment input
    if (commentInputRef.current) {
      commentInputRef.current.focus();
    }
  };
  
  // Handle like/unlike comment
  const handleLikeComment = async (commentId: string, isLiked: boolean) => {
    try {
      let success;
      
      if (isLiked) {
        success = await socialFeaturesService.unlikeComment(commentId);
      } else {
        success = await socialFeaturesService.likeComment(commentId);
      }
      
      if (success) {
        // Update comment likes in the UI
        setComments(prev => 
          prev.map(comment => 
            comment.id === commentId 
              ? { 
                  ...comment, 
                  likes: isLiked ? comment.likes - 1 : comment.likes + 1,
                  isLiked: !isLiked
                }
              : comment
          )
        );
      }
    } catch (err) {
      console.error('Error liking/unliking comment:', err);
    }
  };
  
  // Format timestamp to relative time
  const formatRelativeTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) {
      return t('time.just_now');
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} ${minutes === 1 ? t('time.minute_ago') : t('time.minutes_ago')}`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} ${hours === 1 ? t('time.hour_ago') : t('time.hours_ago')}`;
    } else if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days} ${days === 1 ? t('time.day_ago') : t('time.days_ago')}`;
    } else {
      return date.toLocaleDateString();
    }
  };
  
  // Render comment item
  const renderComment = (comment: Comment) => {
    const isReply = !!comment.parentCommentId;
    
    return (
      <motion.div
        key={comment.id}
        initial={animationEnabled ? { opacity: 0, y: 20 } : { opacity: 1 }}
        animate={animationEnabled ? { opacity: 1, y: 0 } : { opacity: 1 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
        className={`p-4 mb-3 rounded-lg ${isReply ? 'ml-8' : ''} ${
          isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
        }`}
      >
        <div className="flex items-start">
          <div className="flex-shrink-0 mr-3">
            {comment.userAvatar ? (
              <img
                src={comment.userAvatar}
                alt={comment.userName}
                className="w-8 h-8 rounded-full"
              />
            ) : (
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                isDarkMode ? 'bg-blue-600' : 'bg-blue-500'
              }`}>
                {comment.userName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center mb-1">
              <span className="font-medium mr-2">{comment.userName}</span>
              <span className="text-xs text-gray-500">
                {formatRelativeTime(comment.timestamp)}
              </span>
              {comment.createdOffline && (
                <span className="ml-2 text-xs px-2 py-0.5 rounded bg-yellow-200 text-yellow-800">
                  {t('comments.pending_sync')}
                </span>
              )}
            </div>
            
            <p className={`mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {comment.content}
            </p>
            
            <div className="flex items-center text-sm">
              <button
                onClick={() => handleLikeComment(comment.id, !!comment.isLiked)}
                className={`flex items-center mr-4 ${
                  comment.isLiked
                    ? 'text-blue-500'
                    : isDarkMode
                    ? 'text-gray-400 hover:text-blue-500'
                    : 'text-gray-500 hover:text-blue-500'
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-1"
                  fill={comment.isLiked ? 'currentColor' : 'none'}
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                  />
                </svg>
                {comment.likes}
              </button>
              
              <button
                onClick={() => handleReplyClick(comment.id)}
                className={`flex items-center ${
                  isDarkMode
                    ? 'text-gray-400 hover:text-blue-500'
                    : 'text-gray-500 hover:text-blue-500'
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
                  />
                </svg>
                {t('comments.reply')}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };
  
  return (
    <div className={`comment-section ${className}`}>
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-4">{t('comments.title')}</h3>
        
        {/* Comment sorting options */}
        <div className="flex mb-4">
          <button
            onClick={() => setSortBy('newest')}
            className={`mr-4 text-sm ${
              sortBy === 'newest'
                ? 'font-semibold text-blue-500'
                : isDarkMode
                ? 'text-gray-400'
                : 'text-gray-600'
            }`}
          >
            {t('comments.sort_newest')}
          </button>
          <button
            onClick={() => setSortBy('oldest')}
            className={`mr-4 text-sm ${
              sortBy === 'oldest'
                ? 'font-semibold text-blue-500'
                : isDarkMode
                ? 'text-gray-400'
                : 'text-gray-600'
            }`}
          >
            {t('comments.sort_oldest')}
          </button>
          <button
            onClick={() => setSortBy('popular')}
            className={`text-sm ${
              sortBy === 'popular'
                ? 'font-semibold text-blue-500'
                : isDarkMode
                ? 'text-gray-400'
                : 'text-gray-600'
            }`}
          >
            {t('comments.sort_popular')}
          </button>
        </div>
        
        {/* Comment form */}
        <form onSubmit={handleSubmitComment} className="mb-6">
          <div className="mb-2">
            <textarea
              ref={commentInputRef}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder={
                replyTo
                  ? t('comments.reply_placeholder')
                  : t('comments.comment_placeholder')
              }
              className={`w-full p-3 rounded-lg border ${
                isDarkMode
                  ? 'bg-gray-800 border-gray-700 text-white'
                  : 'bg-white border-gray-300'
              }`}
              rows={3}
            />
          </div>
          
          <div className="flex items-center justify-between">
            {replyTo && (
              <button
                type="button"
                onClick={() => setReplyTo(null)}
                className="text-sm text-gray-500"
              >
                {t('comments.cancel_reply')}
              </button>
            )}
            
            <button
              type="submit"
              disabled={!newComment.trim()}
              className={`px-4 py-2 rounded-lg font-medium ${
                newComment.trim()
                  ? 'bg-blue-500 hover:bg-blue-600 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {replyTo ? t('comments.post_reply') : t('comments.post_comment')}
            </button>
          </div>
        </form>
        
        {/* Error message */}
        {error && (
          <div className="p-3 mb-4 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}
        
        {/* Comments list */}
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : comments.length > 0 ? (
          <AnimatePresence>
            {comments.map((comment) => renderComment(comment))}
          </AnimatePresence>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">{t('comments.no_comments')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentSection;
