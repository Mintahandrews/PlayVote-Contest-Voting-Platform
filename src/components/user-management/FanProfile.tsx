import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar, 
  Edit2, 
  Save, 
  X, 
  Camera,
  Globe,
  Heart,
  Award,
  MessageSquare,
  Eye,
  EyeOff
} from 'lucide-react';
import { FanUser } from '../../data/userModels';

interface FanProfileProps {
  fanUser: FanUser;
  onUpdateProfile?: (updates: Partial<FanUser>) => void;
}

const FanProfile: React.FC<FanProfileProps> = ({ fanUser, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<Partial<FanUser>>({
    profile: { ...fanUser.profile }
  });
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      profile: {
        ...profileData.profile!,
        [name]: value
      }
    });
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
        setProfileData({
          ...profileData,
          profile: {
            ...profileData.profile!,
            avatarUrl: reader.result as string
          }
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverPreview(reader.result as string);
        setProfileData({
          ...profileData,
          profile: {
            ...profileData.profile!,
            coverImageUrl: reader.result as string
          }
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (onUpdateProfile) {
      onUpdateProfile(profileData);
    }
    setIsEditing(false);
    setAvatarPreview(null);
    setCoverPreview(null);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setProfileData({
      profile: { ...fanUser.profile }
    });
    setAvatarPreview(null);
    setCoverPreview(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden transition-all duration-300 hover:shadow-lg border border-gray-100">
      {/* Cover Image */}
      <div className="relative h-48 md:h-64 bg-gray-100">
        <img 
          src={coverPreview || fanUser.profile?.coverImageUrl || '/images/default-cover.jpg'} 
          alt="Cover" 
          className="w-full h-full object-cover"
        />
        
        {isEditing && (
          <label className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full cursor-pointer hover:bg-opacity-70 transition-all duration-200 shadow-sm">
            <Camera size={20} />
            <input 
              type="file" 
              className="hidden" 
              accept="image/*" 
              onChange={handleCoverChange}
            />
          </label>
        )}
      </div>

      {/* Profile Header */}
      <div className="relative px-6 pb-6">
        <div className="flex justify-between">
          <div className="flex items-end -mt-12">
            <div className="relative">
              <img 
                src={avatarPreview || fanUser.profile?.avatarUrl || '/images/default-avatar.jpg'} 
                alt={fanUser.profile?.displayName || fanUser.username} 
                className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-md"
              />
              
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-primary-500 text-white p-1 rounded-full cursor-pointer hover:bg-primary-600 transition-all duration-200 shadow-sm">
                  <Camera size={16} />
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleAvatarChange}
                  />
                </label>
              )}
            </div>
            
            <div className="ml-4 pb-2">
              <h1 className="text-2xl font-bold text-gray-900 transition-all duration-200">{fanUser.profile?.displayName || fanUser.username}</h1>
              <p className="text-gray-600 transition-all duration-200">@{fanUser.profile?.username || fanUser.username}</p>
            </div>
          </div>

          {!isEditing ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(true)}
              className="mt-4 flex items-center gap-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm"
            >
              <Edit2 size={16} />
              <span>Edit Profile</span>
            </motion.button>
          ) : (
            <div className="mt-4 flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCancel}
                className="flex items-center gap-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200 shadow-sm"
              >
                <X size={16} />
                <span>Cancel</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="flex items-center gap-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm"
              >
                <Save size={16} />
                <span>Save</span>
              </motion.button>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-6 mt-6">
          <div className="flex items-center">
            <Heart size={18} className="text-red-500 mr-2 transition-all duration-200" />
            <div>
              <p className="text-sm text-gray-500">Votes Cast</p>
              <p className="font-semibold">{fanUser.votingHistory.length}</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <Award size={18} className="text-primary-500 mr-2 transition-all duration-200" />
            <div>
              <p className="text-sm text-gray-500">Badges</p>
              <p className="font-semibold">{fanUser.badges.length}</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <MessageSquare size={18} className="text-secondary-500 mr-2 transition-all duration-200" />
            <div>
              <p className="text-sm text-gray-500">Comments</p>
              <p className="font-semibold">{(fanUser as any).socialActivity?.comments || 0}</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <Calendar size={18} className="text-success-500 mr-2 transition-all duration-200" />
            <div>
              <p className="text-sm text-gray-500">Member Since</p>
              <p className="font-semibold">{new Date(fanUser.registrationDate).getFullYear()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="px-6 py-6 border-t border-gray-100 transition-all duration-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Basic Info */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">About Me</h2>
              
              {!isEditing ? (
                <p className="text-gray-600">
                  {fanUser.profile?.bio || "No bio provided yet."}
                </p>
              ) : (
                <div className="mb-4">
                  <textarea
                    name="bio"
                    value={profileData.profile?.bio || ''}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                    placeholder="Tell us about yourself..."
                  />
                </div>
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">Personal Information</h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <User size={18} className="text-primary-500 mt-1 mr-3" />
                  <div className="flex-grow">
                    <p className="text-sm text-gray-500">Full Name</p>
                    {!isEditing ? (
                      <p className="text-gray-800">{fanUser.profile?.fullName || "Not provided"}</p>
                    ) : (
                      <input
                        type="text"
                        name="fullName"
                        value={profileData.profile?.fullName || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                      />
                    )}
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail size={18} className="text-primary-500 mt-1 mr-3" />
                  <div className="flex-grow">
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-800">{fanUser.email}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {(fanUser as any).emailVerified ? (
                        <span className="text-green-600 flex items-center">
                          <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                          Verified
                        </span>
                      ) : (
                        <span className="text-amber-600 flex items-center">
                          <span className="w-2 h-2 bg-amber-500 rounded-full mr-1"></span>
                          Not verified
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MapPin size={18} className="text-primary-500 mt-1 mr-3" />
                  <div className="flex-grow">
                    <p className="text-sm text-gray-500">Location</p>
                    {!isEditing ? (
                      <p className="text-gray-800">{fanUser.profile?.location || "Not provided"}</p>
                    ) : (
                      <input
                        type="text"
                        name="location"
                        value={profileData.profile?.location || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                        placeholder="City, Country"
                      />
                    )}
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Globe size={18} className="text-primary-500 mt-1 mr-3" />
                  <div className="flex-grow">
                    <p className="text-sm text-gray-500">Website</p>
                    {!isEditing ? (
                      <p className="text-gray-800">
                        {fanUser.profile?.website ? (
                          <a href={fanUser.profile?.website} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline transition-all duration-200">
                            {fanUser.profile?.website}
                          </a>
                        ) : (
                          "Not provided"
                        )}
                      </p>
                    ) : (
                      <input
                        type="text"
                        name="website"
                        value={profileData.profile?.website || ''}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                        placeholder="https://yourwebsite.com"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">Sports Interests</h2>
              
              {!isEditing ? (
                <div className="flex flex-wrap gap-2">
                  {fanUser.profile?.sportsInterests && fanUser.profile?.sportsInterests.length > 0 ? (
                    fanUser.profile?.sportsInterests.map((sport, index) => (
                      <span key={index} className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm transition-all duration-200 shadow-sm">
                        {sport}
                      </span>
                    ))
                  ) : (
                    <p className="text-gray-600">No sports interests added yet.</p>
                  )}
                </div>
              ) : (
                <div className="mb-4">
                  <input
                    type="text"
                    name="sportsInterests"
                    value={profileData.profile?.sportsInterests?.join(', ') || ''}
                    onChange={(e) => {
                      const interests = e.target.value.split(',').map(item => item.trim()).filter(item => item);
                      setProfileData({
                        ...profileData,
                        profile: {
                          ...profileData.profile!,
                          sportsInterests: interests
                        }
                      });
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                    placeholder="Basketball, Football, Tennis, etc. (comma separated)"
                  />
                  <p className="text-xs text-gray-500 mt-1">Separate interests with commas</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Privacy & Badges */}
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-xl shadow-sm transition-all duration-200">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">Privacy Settings</h2>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Eye size={16} className="text-primary-500 mr-2" />
                    <span className="text-sm text-gray-700">Profile Visibility</span>
                  </div>
                  <div className="relative">
                    <select
                      disabled={!isEditing}
                      value={profileData.privacySettings?.profileVisibility || fanUser.privacySettings.profileVisibility}
                      onChange={(e) => {
                        setProfileData({
                          ...profileData,
                          privacySettings: {
                            ...profileData.privacySettings || fanUser.privacySettings,
                            profileVisibility: e.target.value as 'public' | 'private' | 'friends'
                          }
                        });
                      }}
                      className={`pl-3 pr-8 py-1 border rounded-lg text-sm transition-all duration-200 ${
                        isEditing 
                          ? 'border-gray-300 bg-white' 
                          : 'border-transparent bg-gray-100'
                      }`}
                    >
                      <option value="public">Public</option>
                      <option value="friends">Friends Only</option>
                      <option value="private">Private</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <EyeOff size={16} className="text-gray-500 mr-2" />
                    <span className="text-sm text-gray-700">Hide Voting History</span>
                  </div>
                  <div>
                    <label className="inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        disabled={!isEditing}
                        checked={profileData.privacySettings?.hideVotingHistory || fanUser.privacySettings.hideVotingHistory}
                        onChange={(e) => {
                          setProfileData({
                            ...profileData,
                            privacySettings: {
                              ...profileData.privacySettings || fanUser.privacySettings,
                              hideVotingHistory: e.target.checked
                            }
                          });
                        }}
                        className="sr-only peer"
                      />
                      <div className={`relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer ${
                        (profileData.privacySettings?.hideVotingHistory || fanUser.privacySettings.hideVotingHistory) 
                          ? 'peer-checked:after:translate-x-full peer-checked:bg-amber-500' 
                          : ''
                      } after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${
                        isEditing ? '' : 'opacity-75'
                      }`}></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">Badges</h2>
              
              {fanUser.badges.length > 0 ? (
                <div className="grid grid-cols-2 gap-2">
                  {fanUser.badges.slice(0, 6).map((badge) => (
                    <div key={badge.id} className="flex items-center p-2 bg-gray-50 rounded-md">
                      <div className="w-8 h-8 flex items-center justify-center bg-amber-100 rounded-full mr-2">
                        <Award size={16} className="text-amber-600" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-800">{badge.name}</p>
                        <p className="text-xs text-gray-500">{badge.category}</p>
                      </div>
                    </div>
                  ))}
                  
                  {fanUser.badges.length > 6 && (
                    <div className="col-span-2 text-center mt-2">
                      <button className="text-sm text-amber-600 hover:text-amber-700 font-medium">
                        View All Badges ({fanUser.badges.length})
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-gray-600 text-sm">No badges earned yet.</p>
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">Account Info</h2>
              
              <div className="space-y-2 text-sm">
                <p className="flex justify-between">
                  <span className="text-gray-500">Member Since:</span>
                  <span className="text-gray-800">{formatDate(fanUser.registrationDate)}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-500">Last Login:</span>
                  <span className="text-gray-800">{formatDate(fanUser.lastLogin)}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-500">Account Status:</span>
                  <span className="text-green-600 font-medium">Active</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FanProfile;
