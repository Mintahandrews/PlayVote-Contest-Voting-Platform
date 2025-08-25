import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/ApiService';

interface UserStats {
  totalVotes: number;
  contestsCreated: number;
  contestsParticipated: number;
  predictions: number;
  predictionAccuracy: number;
}

export default function UserProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  
  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      // Use optional chaining to safely access the bio property
      setBio((user as any).bio || '');
      setAvatar(user.avatar || '');
      
      // Fetch user stats
      const fetchUserStats = async () => {
        try {
          const stats = await apiService.get<UserStats>('/user/stats');
          setUserStats(stats);
        } catch (error) {
          console.error('Failed to fetch user stats:', error);
          toast.error('Failed to load user statistics');
        }
      };
      
      fetchUserStats();
    }
  }, [user]);
  
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const updatedUserData = await apiService.updateProfile({
        name,
        bio,
        avatar,
      });
      
      updateUser(updatedUserData);
      setIsEditing(false);
      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Failed to update profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/auth/login');
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout failed:', error);
      toast.error('Logout failed');
    }
  };
  
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please login to view your profile</p>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
            <div className="flex flex-col md:flex-row items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white mb-4 md:mb-0 md:mr-6">
                <img 
                  src={avatar || 'https://via.placeholder.com/150'} 
                  alt={`${name}'s avatar`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-2xl font-bold text-white">{name}</h1>
                <p className="text-blue-100">{email}</p>
                {user.subscription && (
                  <div className="mt-2">
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      {user.subscription.planName}
                    </span>
                  </div>
                )}
              </div>
              <div className="ml-auto mt-4 md:mt-0">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-md font-medium mr-2"
                >
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-transparent border border-white text-white hover:bg-white hover:text-blue-600 px-4 py-2 rounded-md font-medium"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
          
          {/* Profile Content */}
          <div className="p-6">
            {isEditing ? (
              <form onSubmit={handleSaveProfile}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 bg-gray-100 rounded-md cursor-not-allowed"
                    />
                    <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Bio
                    </label>
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Avatar URL
                    </label>
                    <input
                      type="url"
                      value={avatar}
                      onChange={(e) => setAvatar(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://example.com/avatar.jpg"
                    />
                  </div>
                  
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        isLoading ? 'opacity-70 cursor-not-allowed' : ''
                      }`}
                    >
                      {isLoading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                {/* User Bio */}
                <div>
                  <h2 className="text-xl font-semibold mb-2">About</h2>
                  <p className="text-gray-600 dark:text-gray-300">
                    {bio || 'No bio provided yet.'}
                  </p>
                </div>
                
                {/* User Stats */}
                {userStats && (
                  <div>
                    <h2 className="text-xl font-semibold mb-4">Statistics</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-blue-600">{userStats.totalVotes}</p>
                        <p className="text-gray-500 dark:text-gray-400">Total Votes</p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-blue-600">{userStats.contestsCreated}</p>
                        <p className="text-gray-500 dark:text-gray-400">Contests Created</p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-blue-600">{userStats.contestsParticipated}</p>
                        <p className="text-gray-500 dark:text-gray-400">Contests Participated</p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-blue-600">{userStats.predictions}</p>
                        <p className="text-gray-500 dark:text-gray-400">Predictions Made</p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center">
                        <p className="text-2xl font-bold text-blue-600">{userStats.predictionAccuracy}%</p>
                        <p className="text-gray-500 dark:text-gray-400">Prediction Accuracy</p>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Vote Balance */}
                {user.voteBalance !== undefined && (
                  <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-blue-800 dark:text-blue-200">Vote Balance</h3>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-300">{user.voteBalance} votes</p>
                      </div>
                      <button
                        onClick={() => navigate('/vote-packages')}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                      >
                        Buy More Votes
                      </button>
                    </div>
                  </div>
                )}
                
                {/* Subscription */}
                {user.subscription && (
                  <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded-lg">
                    <h3 className="font-semibold text-purple-800 dark:text-purple-200">Current Subscription</h3>
                    <div className="flex justify-between items-center mt-2">
                      <div>
                        <p className="text-lg font-bold text-purple-600 dark:text-purple-300">
                          {user.subscription.planName}
                        </p>
                        <p className="text-sm text-purple-500 dark:text-purple-400">
                          Status: {user.subscription.status}
                        </p>
                        <p className="text-sm text-purple-500 dark:text-purple-400">
                          Expires: {new Date(user.subscription.expiresAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => navigate('/subscription-management')}
                        className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                      >
                        Manage Subscription
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
