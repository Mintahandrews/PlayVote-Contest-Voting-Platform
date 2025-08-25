import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  Globe, 
  Calendar, 
  MapPin, 
  Mail, 
  Phone, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  Edit3,
  Save,
  X,
  Upload,
  CheckCircle2
} from 'lucide-react';
import { OrganizationUser } from '../../data/userModels';

interface OrganizationProfileProps {
  organization: OrganizationUser;
  onUpdate?: (updatedProfile: Partial<OrganizationUser['organizationProfile']>) => void;
  isEditable?: boolean;
}

const OrganizationProfile: React.FC<OrganizationProfileProps> = ({ 
  organization, 
  onUpdate,
  isEditable = false
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(organization.organizationProfile);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setEditedProfile(prev => {
        const parentObj = prev[parent as keyof typeof prev];
        // Ensure parentObj is an object before spreading
        const safeParentObj = (parentObj && typeof parentObj === 'object') ? parentObj : {};
        
        return {
          ...prev,
          [parent]: {
            ...safeParentObj,
            [child]: value
          }
        };
      });
    } else {
      setEditedProfile(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSocialLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedProfile(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value
      }
    }));
  };

  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCoverImageFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setCoverImagePreview(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setLogoFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogoPreview(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (onUpdate) {
      onUpdate(editedProfile);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(organization.organizationProfile);
    setCoverImagePreview(null);
    setLogoPreview(null);
    setCoverImageFile(null);
    setLogoFile(null);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg">
      {/* Cover Image */}
      <div className="relative h-48 md:h-64 overflow-hidden rounded-t-xl">
        {isEditing ? (
          <>
            <img 
              src={coverImagePreview || organization.organizationProfile.coverImage} 
              alt={`${organization.organizationProfile.name} cover`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-all duration-300">
              <label className="cursor-pointer bg-white text-primary-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-all duration-200 shadow-sm">
                <Upload size={18} />
                <span>Upload Cover Image</span>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleCoverImageChange}
                />
              </label>
            </div>
          </>
        ) : (
          <img 
            src={organization.organizationProfile.coverImage} 
            alt={`${organization.organizationProfile.name} cover`}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Logo and Organization Name */}
      <div className="relative px-6 pb-6">
        <div className="flex flex-col md:flex-row md:items-end -mt-12 md:-mt-16 mb-6">
          <div className="relative">
            {isEditing ? (
              <div className="relative">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-white p-1 shadow-card overflow-hidden">
                  <img 
                    src={logoPreview || organization.organizationProfile.logo} 
                    alt={`${organization.organizationProfile.name} logo`}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-xl flex items-center justify-center transition-all duration-300">
                  <label className="cursor-pointer bg-white text-primary-600 p-2 rounded-full shadow-sm hover:bg-gray-50 transition-all duration-200">
                    <Upload size={16} />
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={handleLogoChange}
                    />
                  </label>
                </div>
              </div>
            ) : (
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-white p-1 shadow-card">
                <img 
                  src={organization.organizationProfile.logo} 
                  alt={`${organization.organizationProfile.name} logo`}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            )}
          </div>
          
          <div className="mt-4 md:mt-0 md:ml-6 flex-1">
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={editedProfile.name}
                onChange={handleInputChange}
                className="text-2xl md:text-3xl font-bold text-gray-900 bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
              />
            ) : (
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 transition-all duration-200">{organization.organizationProfile.name}</h1>
            )}
            
            {isEditing ? (
              <textarea
                name="description"
                value={editedProfile.description}
                onChange={handleInputChange}
                rows={3}
                className="mt-2 text-gray-600 bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
              />
            ) : (
              <p className="mt-2 text-gray-600">{organization.organizationProfile.description}</p>
            )}
          </div>

          {/* Edit/Save Buttons */}
          {isEditable && (
            <div className="mt-4 md:mt-0">
              {isEditing ? (
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSave}
                    className="flex items-center gap-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm"
                  >
                    <Save size={16} />
                    <span>Save</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCancel}
                    className="flex items-center gap-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-all duration-200 shadow-sm"
                  >
                    <X size={16} />
                    <span>Cancel</span>
                  </motion.button>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-all duration-200 shadow-sm"
                >
                  <Edit3 size={16} />
                  <span>Edit Profile</span>
                </motion.button>
              )}
            </div>
          )}
        </div>

        {/* Organization Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column - Basic Info */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2 flex items-center">Organization Information</h2>
            
            <div className="space-y-3">
              <div className="flex items-start">
                <Building2 size={18} className="text-primary-500 mt-1 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Industry</p>
                  {isEditing ? (
                    <input
                      type="text"
                      name="industry"
                      value={editedProfile.industry}
                      onChange={handleInputChange}
                      className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 w-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                    />
                  ) : (
                    <p className="text-gray-800">{organization.organizationProfile.industry}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start">
                <Globe size={18} className="text-primary-500 mt-1 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Website</p>
                  {isEditing ? (
                    <input
                      type="text"
                      name="website"
                      value={editedProfile.website}
                      onChange={handleInputChange}
                      className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 w-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                    />
                  ) : (
                    <a href={organization.organizationProfile.website} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline transition-all duration-200">
                      {organization.organizationProfile.website}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start">
                <Calendar size={18} className="text-primary-500 mt-1 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Founded</p>
                  {isEditing ? (
                    <input
                      type="number"
                      name="foundedYear"
                      value={editedProfile.foundedYear}
                      onChange={handleInputChange}
                      className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 w-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                    />
                  ) : (
                    <p className="text-gray-800">{organization.organizationProfile.foundedYear}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start">
                <MapPin size={18} className="text-primary-500 mt-1 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        name="location.address"
                        value={editedProfile.location.address}
                        onChange={handleInputChange}
                        placeholder="Address"
                        className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 w-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          name="location.city"
                          value={editedProfile.location.city}
                          onChange={handleInputChange}
                          placeholder="City"
                          className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                        />
                        <input
                          type="text"
                          name="location.state"
                          value={editedProfile.location.state}
                          onChange={handleInputChange}
                          placeholder="State"
                          className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          name="location.country"
                          value={editedProfile.location.country}
                          onChange={handleInputChange}
                          placeholder="Country"
                          className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                        />
                        <input
                          type="text"
                          name="location.postalCode"
                          value={editedProfile.location.postalCode}
                          onChange={handleInputChange}
                          placeholder="Postal Code"
                          className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                        />
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-800">
                      {organization.organizationProfile.location.address}, {organization.organizationProfile.location.city}, {organization.organizationProfile.location.state} {organization.organizationProfile.location.postalCode}, {organization.organizationProfile.location.country}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact & Social */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2 flex items-center">Contact Information</h2>
            
            <div className="space-y-3">
              <div className="flex items-start">
                <Mail size={18} className="text-primary-500 mt-1 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  {isEditing ? (
                    <input
                      type="email"
                      name="contactEmail"
                      value={editedProfile.contactEmail}
                      onChange={handleInputChange}
                      className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 w-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                    />
                  ) : (
                    <a href={`mailto:${organization.organizationProfile.contactEmail}`} className="text-primary-600 hover:underline transition-all duration-200">
                      {organization.organizationProfile.contactEmail}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start">
                <Phone size={18} className="text-primary-500 mt-1 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  {isEditing ? (
                    <input
                      type="tel"
                      name="contactPhone"
                      value={editedProfile.contactPhone}
                      onChange={handleInputChange}
                      className="text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1 w-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                    />
                  ) : (
                    <p className="text-gray-800">{organization.organizationProfile.contactPhone}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-sm text-gray-500 mb-2">Social Media</p>
                <div className="flex flex-wrap gap-3">
                  {isEditing ? (
                    <div className="space-y-2 w-full">
                      <div className="flex items-center">
                        <Facebook size={18} className="text-blue-600 mr-2" />
                        <input
                          type="text"
                          name="facebook"
                          value={editedProfile.socialLinks.facebook || ''}
                          onChange={handleSocialLinkChange}
                          placeholder="Facebook URL"
                          className="text-gray-800 bg-gray-50 border border-gray-300 rounded px-3 py-1 flex-1"
                        />
                      </div>
                      <div className="flex items-center">
                        <Twitter size={18} className="text-blue-400 mr-2" />
                        <input
                          type="text"
                          name="twitter"
                          value={editedProfile.socialLinks.twitter || ''}
                          onChange={handleSocialLinkChange}
                          placeholder="Twitter URL"
                          className="text-gray-800 bg-gray-50 border border-gray-300 rounded px-3 py-1 flex-1"
                        />
                      </div>
                      <div className="flex items-center">
                        <Instagram size={18} className="text-pink-600 mr-2" />
                        <input
                          type="text"
                          name="instagram"
                          value={editedProfile.socialLinks.instagram || ''}
                          onChange={handleSocialLinkChange}
                          placeholder="Instagram URL"
                          className="text-gray-800 bg-gray-50 border border-gray-300 rounded px-3 py-1 flex-1"
                        />
                      </div>
                      <div className="flex items-center">
                        <Linkedin size={18} className="text-blue-700 mr-2" />
                        <input
                          type="text"
                          name="linkedin"
                          value={editedProfile.socialLinks.linkedin || ''}
                          onChange={handleSocialLinkChange}
                          placeholder="LinkedIn URL"
                          className="text-gray-800 bg-gray-50 border border-gray-300 rounded px-3 py-1 flex-1"
                        />
                      </div>
                      <div className="flex items-center">
                        <Youtube size={18} className="text-red-600 mr-2" />
                        <input
                          type="text"
                          name="youtube"
                          value={editedProfile.socialLinks.youtube || ''}
                          onChange={handleSocialLinkChange}
                          placeholder="YouTube URL"
                          className="text-gray-800 bg-gray-50 border border-gray-300 rounded px-3 py-1 flex-1"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      {organization.organizationProfile.socialLinks.facebook && (
                        <a href={organization.organizationProfile.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all duration-200 shadow-sm">
                          <Facebook size={18} className="text-blue-600" />
                        </a>
                      )}
                      {organization.organizationProfile.socialLinks.twitter && (
                        <a href={organization.organizationProfile.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all duration-200 shadow-sm">
                          <Twitter size={18} className="text-blue-400" />
                        </a>
                      )}
                      {organization.organizationProfile.socialLinks.instagram && (
                        <a href={organization.organizationProfile.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all duration-200 shadow-sm">
                          <Instagram size={18} className="text-pink-600" />
                        </a>
                      )}
                      {organization.organizationProfile.socialLinks.linkedin && (
                        <a href={organization.organizationProfile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all duration-200 shadow-sm">
                          <Linkedin size={18} className="text-blue-700" />
                        </a>
                      )}
                      {organization.organizationProfile.socialLinks.youtube && (
                        <a href={organization.organizationProfile.socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-all duration-200 shadow-sm">
                          <Youtube size={18} className="text-red-600" />
                        </a>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationProfile;
