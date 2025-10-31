import React, { useState } from 'react';
import { MdEdit, MdDelete, MdPerson, MdPhone, MdEmail, MdLocationOn, MdCake, MdMoreVert } from 'react-icons/md';

const FamilyMembersList = ({ familyMembers, onEditMember, onDeleteMember }) => {
  const [selectedMember, setSelectedMember] = useState(null);
  const [showActions, setShowActions] = useState(null);

  const handleEdit = (member) => {
    onEditMember(member);
    setShowActions(null);
  };

  const handleDelete = (member) => {
    if (window.confirm(`Are you sure you want to delete ${member.firstName} ${member.lastName}?`)) {
      onDeleteMember(member.id);
      setShowActions(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const getRelationshipColor = (relationship) => {
    const colors = {
      'Spouse': 'bg-pink-100 text-pink-800',
      'Child': 'bg-blue-100 text-blue-800',
      'Parent': 'bg-purple-100 text-purple-800',
      'Sibling': 'bg-green-100 text-green-800',
      'Grandparent': 'bg-yellow-100 text-yellow-800',
      'Grandchild': 'bg-indigo-100 text-indigo-800',
      'Uncle/Aunt': 'bg-orange-100 text-orange-800',
      'Nephew/Niece': 'bg-teal-100 text-teal-800',
      'Cousin': 'bg-cyan-100 text-cyan-800',
      'Other': 'bg-gray-100 text-gray-800'
    };
    return colors[relationship] || colors['Other'];
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="px-6 py-3 border-b border-gray-200 bg-gradient-to-r from-blue-300 to-blue-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <MdPerson className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Family Members ({familyMembers.length})</h2>
              <p className="text-sm text-gray-800">Manage your family members and their information</p>
            </div>
          </div>
        </div>
      </div>

      {/* Family Members Grid */}
      <div className="p-6">
        {familyMembers.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <MdPerson className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Family Members Yet</h3>
            <p className="text-gray-500 mb-6">Add your first family member to get started</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {familyMembers.map((member, index) => (
              <div
                key={member.id}
                className="bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fadeInUp relative overflow-hidden"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                }}
              >
                {/* Member Header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-300 to-blue-300 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-lg">
                          {member.firstName.charAt(0)}{member.lastName.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {member.firstName} {member.lastName}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRelationshipColor(member.relationship)}`}>
                            {member.relationship}
                          </span>
                          <span className="text-xs text-gray-500">
                            {calculateAge(member.birthDate)} years old
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Actions Menu */}
                    <div className="relative">
                      <button
                        onClick={() => setShowActions(showActions === member.id ? null : member.id)}
                        className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                      >
                        <MdMoreVert className="w-5 h-5" />
                      </button>
                      
                      {showActions === member.id && (
                        <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[100px] animate-fadeIn">
                          <button
                            onClick={() => handleEdit(member)}
                            className="w-full px-3 py-2 text-left text-sm text-blue-600 hover:bg-blue-50 flex items-center space-x-1"
                          >
                            <MdEdit className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete(member)}
                            className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-1"
                          >
                            <MdDelete className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Member Details */}
                <div className="p-4 space-y-3">
                  {/* Contact Info */}
                  <div className="space-y-2">
                    {member.email && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MdEmail className="w-4 h-4 text-gray-400" />
                        <span className="truncate">{member.email}</span>
                      </div>
                    )}
                    {member.phone && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MdPhone className="w-4 h-4 text-gray-400" />
                        <span>{member.phone}</span>
                      </div>
                    )}
                    {member.address && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MdLocationOn className="w-4 h-4 text-gray-400" />
                        <span className="truncate">{member.address}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MdCake className="w-4 h-4 text-gray-400" />
                      <span>{formatDate(member.birthDate)}</span>
                    </div>
                  </div>

                  {/* Emergency Contact */}
                  {member.emergencyContact && (
                    <div className="pt-2 border-t border-gray-100">
                      <div className="text-xs text-gray-500 mb-1">Emergency Contact</div>
                      <div className="text-sm text-gray-700">
                        {member.emergencyContact}
                        {member.emergencyPhone && (
                          <span className="text-gray-500 ml-2">({member.emergencyPhone})</span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Medical Info */}
                  {(member.allergies || member.medications) && (
                    <div className="pt-2 border-t border-gray-100">
                      <div className="text-xs text-gray-500 mb-1">Medical Information</div>
                      {member.allergies && (
                        <div className="text-sm text-red-600 mb-1">
                          <span className="font-medium">Allergies:</span> {member.allergies}
                        </div>
                      )}
                      {member.medications && (
                        <div className="text-sm text-blue-600">
                          <span className="font-medium">Medications:</span> {member.medications}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                {/* <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex space-x-1">
                  <button
                    onClick={() => handleEdit(member)}
                    className="flex-1 w-40 px-1 py-2 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-1"
                  >
                    <MdEdit className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(member)}
                    className="flex-1 px-1 py-2 bg-red-600 text-white text-xs font-medium rounded-md hover:bg-red-700 transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-1"
                  >
                    <MdDelete className="w-3 h-3" />
                    <span>Delete</span>
                  </button>
                </div> */}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FamilyMembersList;
