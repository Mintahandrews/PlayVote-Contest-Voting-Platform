import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserPlus, 
  Edit, 
  Trash2, 
  Mail, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Shield,
  ShieldCheck,
  User,
  Users,
  ChevronDown,
  ChevronUp,
  Save,
  X
} from 'lucide-react';
import { TeamMember } from '../../data/userModels';

interface TeamManagementProps {
  teamMembers: TeamMember[];
  onAddMember?: (member: Partial<TeamMember>) => void;
  onUpdateMember?: (id: string, updates: Partial<TeamMember>) => void;
  onRemoveMember?: (id: string) => void;
  onResendInvite?: (email: string) => void;
}

const TeamManagement: React.FC<TeamManagementProps> = ({
  teamMembers,
  onAddMember,
  onUpdateMember,
  onRemoveMember,
  onResendInvite
}) => {
  const [showAddMemberForm, setShowAddMemberForm] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(null);
  const [newMember, setNewMember] = useState({
    email: '',
    name: '',
    role: 'viewer' as TeamMember['role']
  });
  const [editedMember, setEditedMember] = useState<Partial<TeamMember> | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleAddMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddMember && newMember.email && newMember.name) {
      onAddMember(newMember);
      setNewMember({
        email: '',
        name: '',
        role: 'viewer'
      });
      setShowAddMemberForm(false);
    }
  };

  const handleEditMember = (member: TeamMember) => {
    setEditingMemberId(member.id);
    setEditedMember({ ...member });
  };

  const handleSaveEdit = () => {
    if (onUpdateMember && editingMemberId && editedMember) {
      onUpdateMember(editingMemberId, editedMember);
      setEditingMemberId(null);
      setEditedMember(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingMemberId(null);
    setEditedMember(null);
  };

  const handlePermissionChange = (permission: keyof TeamMember['permissions']) => {
    if (editedMember) {
      setEditedMember({
        ...editedMember,
        permissions: {
          createContests: editedMember.permissions?.createContests ?? false,
          editContests: editedMember.permissions?.editContests ?? false,
          viewAnalytics: editedMember.permissions?.viewAnalytics ?? false,
          manageTeam: editedMember.permissions?.manageTeam ?? false,
          manageBilling: editedMember.permissions?.manageBilling ?? false,
          [permission]: !editedMember.permissions?.[permission]
        }
      });
    }
  };

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (editedMember) {
      setEditedMember({
        ...editedMember,
        role: e.target.value as TeamMember['role']
      });
    }
  };

  const handleDeleteMember = (id: string) => {
    setConfirmDeleteId(id);
  };

  const confirmDelete = () => {
    if (onRemoveMember && confirmDeleteId) {
      onRemoveMember(confirmDeleteId);
      setConfirmDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setConfirmDeleteId(null);
  };

  const toggleMemberExpand = (id: string) => {
    if (expandedMemberId === id) {
      setExpandedMemberId(null);
    } else {
      setExpandedMemberId(id);
    }
  };

  const getRoleIcon = (role: TeamMember['role']) => {
    switch (role) {
      case 'owner':
        return <ShieldCheck size={16} className="text-primary-600" />;
      case 'admin':
        return <Shield size={16} className="text-info-600" />;
      case 'editor':
        return <Edit size={16} className="text-success-600" />;
      case 'viewer':
        return <User size={16} className="text-gray-600" />;
      default:
        return <User size={16} className="text-gray-600" />;
    }
  };

  const getStatusIcon = (status: TeamMember['status']) => {
    switch (status) {
      case 'active':
        return <CheckCircle size={16} className="text-success-500" />;
      case 'invited':
        return <Mail size={16} className="text-primary-500" />;
      case 'deactivated':
        return <XCircle size={16} className="text-danger-500" />;
      default:
        return <AlertCircle size={16} className="text-gray-500" />;
    }
  };

  const getRoleName = (role: TeamMember['role']) => {
    switch (role) {
      case 'owner':
        return 'Owner';
      case 'admin':
        return 'Administrator';
      case 'editor':
        return 'Editor';
      case 'viewer':
        return 'Viewer';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-card border border-gray-100 p-6 transition-all duration-300 hover:shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center">
          <Users size={20} className="mr-2 text-primary-500" />
          Team Management
        </h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddMemberForm(!showAddMemberForm)}
          className="flex items-center gap-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm"
        >
          <UserPlus size={16} />
          <span>Add Team Member</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {showAddMemberForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-6"
          >
            <form onSubmit={handleAddMemberSubmit} className="bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-sm transition-all duration-200">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Invite New Team Member</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    value={newMember.name}
                    onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={newMember.email}
                    onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                    required
                  />
                </div>
              </div>
              <div className="mb-4">
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <select
                  id="role"
                  value={newMember.role}
                  onChange={(e) => setNewMember({ ...newMember, role: e.target.value as TeamMember['role'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="admin">Administrator</option>
                  <option value="editor">Editor</option>
                  <option value="viewer">Viewer</option>
                </select>
                <p className="mt-1 text-sm text-gray-500">
                  {newMember.role === 'admin' && 'Can manage team, contests, and view analytics'}
                  {newMember.role === 'editor' && 'Can create and edit contests, view analytics'}
                  {newMember.role === 'viewer' && 'Can only view contests and analytics'}
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddMemberForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200 shadow-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Team Member
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date Added
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {teamMembers.map((member) => (
              <React.Fragment key={member.id}>
                <tr className={`${expandedMemberId === member.id ? 'bg-primary-50' : 'hover:bg-gray-50'} transition-all duration-200`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-full" src={member.avatarUrl} alt={member.name} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{member.name}</div>
                        <div className="text-sm text-gray-500">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getRoleIcon(member.role)}
                      <span className="ml-1 text-sm text-gray-900">{getRoleName(member.role)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(member.status)}
                      <span className="ml-1 text-sm text-gray-900 capitalize">{member.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(member.dateAdded).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end items-center space-x-2">
                      {member.status === 'invited' && onResendInvite && (
                        <button
                          onClick={() => onResendInvite(member.email)}
                          className="text-primary-600 hover:text-primary-800 transition-all duration-200"
                          title="Resend invitation"
                        >
                          <Mail size={18} />
                        </button>
                      )}
                      
                      {member.role !== 'owner' && (
                        <>
                          <button
                            onClick={() => toggleMemberExpand(member.id)}
                            className="text-gray-600 hover:text-gray-900 transition-all duration-200"
                            title={expandedMemberId === member.id ? "Hide details" : "Show details"}
                          >
                            {expandedMemberId === member.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                          </button>
                          
                          {editingMemberId !== member.id && (
                            <>
                              <button
                                onClick={() => handleEditMember(member)}
                                className="text-info-600 hover:text-info-800 transition-all duration-200"
                                title="Edit member"
                              >
                                <Edit size={18} />
                              </button>
                              
                              <button
                                onClick={() => handleDeleteMember(member.id)}
                                className="text-danger-600 hover:text-danger-800 transition-all duration-200"
                                title="Remove member"
                              >
                                <Trash2 size={18} />
                              </button>
                            </>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>

                <AnimatePresence>
                  {expandedMemberId === member.id && editingMemberId !== member.id && (
                    <motion.tr
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <td colSpan={5} className="px-6 py-4 bg-primary-50 transition-all duration-200">
                        <div className="text-sm">
                          <h4 className="font-medium text-gray-900 mb-2">Permissions</h4>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <li className="flex items-center">
                              <div className={`w-4 h-4 rounded-full mr-2 ${member.permissions.createContests ? 'bg-success-500' : 'bg-gray-300'} transition-all duration-200`}></div>
                              <span>Create Contests</span>
                            </li>
                            <li className="flex items-center">
                              <div className={`w-4 h-4 rounded-full mr-2 ${member.permissions.editContests ? 'bg-success-500' : 'bg-gray-300'} transition-all duration-200`}></div>
                              <span>Edit Contests</span>
                            </li>
                            <li className="flex items-center">
                              <div className={`w-4 h-4 rounded-full mr-2 ${member.permissions.viewAnalytics ? 'bg-success-500' : 'bg-gray-300'} transition-all duration-200`}></div>
                              <span>View Analytics</span>
                            </li>
                            <li className="flex items-center">
                              <div className={`w-4 h-4 rounded-full mr-2 ${member.permissions.manageTeam ? 'bg-success-500' : 'bg-gray-300'} transition-all duration-200`}></div>
                              <span>Manage Team</span>
                            </li>
                            <li className="flex items-center">
                              <div className={`w-4 h-4 rounded-full mr-2 ${member.permissions.manageBilling ? 'bg-success-500' : 'bg-gray-300'} transition-all duration-200`}></div>
                              <span>Manage Billing</span>
                            </li>
                          </ul>
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {editingMemberId === member.id && editedMember && (
                    <motion.tr
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <td colSpan={5} className="px-6 py-4 bg-info-50 shadow-inner transition-all duration-200">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                            <select
                              value={editedMember.role}
                              onChange={handleRoleChange}
                              className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 shadow-sm"
                            >
                              <option value="admin">Administrator</option>
                              <option value="editor">Editor</option>
                              <option value="viewer">Viewer</option>
                            </select>
                          </div>
                          
                          <div>
                            <h4 className="text-sm font-medium text-gray-700 mb-2">Permissions</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={editedMember.permissions?.createContests || false}
                                  onChange={() => handlePermissionChange('createContests')}
                                  className="rounded text-primary-500 focus:ring-primary-500 transition-all duration-200"
                                />
                                <span className="text-sm text-gray-700">Create Contests</span>
                              </label>
                              
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={editedMember.permissions?.editContests || false}
                                  onChange={() => handlePermissionChange('editContests')}
                                  className="rounded text-primary-500 focus:ring-primary-500 transition-all duration-200"
                                />
                                <span className="text-sm text-gray-700">Edit Contests</span>
                              </label>
                              
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={editedMember.permissions?.viewAnalytics || false}
                                  onChange={() => handlePermissionChange('viewAnalytics')}
                                  className="rounded text-primary-500 focus:ring-primary-500 transition-all duration-200"
                                />
                                <span className="text-sm text-gray-700">View Analytics</span>
                              </label>
                              
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={editedMember.permissions?.manageTeam || false}
                                  onChange={() => handlePermissionChange('manageTeam')}
                                  className="rounded text-primary-500 focus:ring-primary-500 transition-all duration-200"
                                />
                                <span className="text-sm text-gray-700">Manage Team</span>
                              </label>
                              
                              <label className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  checked={editedMember.permissions?.manageBilling || false}
                                  onChange={() => handlePermissionChange('manageBilling')}
                                  className="rounded text-primary-500 focus:ring-primary-500 transition-all duration-200"
                                />
                                <span className="text-sm text-gray-700">Manage Billing</span>
                              </label>
                            </div>
                          </div>
                          
                          <div className="flex justify-end space-x-2">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={handleCancelEdit}
                              className="flex items-center gap-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200 shadow-sm"
                            >
                              <X size={16} />
                              <span>Cancel</span>
                            </motion.button>
                            
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={handleSaveEdit}
                              className="flex items-center gap-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm"
                            >
                              <Save size={16} />
                              <span>Save Changes</span>
                            </motion.button>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {confirmDeleteId === member.id && (
                    <motion.tr
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <td colSpan={5} className="px-6 py-4 bg-danger-50 shadow-inner transition-all duration-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-danger-600">
                            <AlertCircle size={18} className="mr-2" />
                            <span>Are you sure you want to remove {member.name} from the team?</span>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={cancelDelete}
                              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200 shadow-sm"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={confirmDelete}
                              className="px-4 py-2 bg-danger-600 text-white rounded-lg hover:bg-danger-700 transition-all duration-200 shadow-sm"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {teamMembers.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No team members yet. Add your first team member to get started.</p>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;
