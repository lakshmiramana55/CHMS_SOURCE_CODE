import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';

const CreatePost = () => {
  const [showForm, setShowForm] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedHeartOption, setSelectedHeartOption] = useState('');

  const heartOptions = [
    { value: 'general', label: 'General Post', icon: '📄' },
    { value: 'prayer', label: 'Prayer Request', icon: '🙏' },
    { value: 'testimony', label: 'Testimony', icon: '✨' },
    { value: 'announcement', label: 'Announcement', icon: '📢' },
    { value: 'event', label: 'Event', icon: '📅' }
  ];

  const postTypes = [
    { id: 'post', icon: '📄', label: 'Post' },
    { id: 'prayer', icon: '👥', label: 'Prayer' },
    { id: 'testimony', icon: '✨', label: 'Testimony' },
    { id: 'announcement', icon: '📊', label: 'Announcement' },
    { id: 'event', icon: '📅', label: 'Event' }
  ];

  const visibilityOptions = [
    'Everyone',
    'Church Only',
    'Specific Roles',
    'Groups',
    'Private'
  ];

  const categoryOptions = [
    'General',
    'Community',
    'Spiritual Growth',
    'Support & Care',
    'Youth & Kids',
    'Missions'
  ];

  const initialValues = {
    title: '',
    content: '',
    visibility: 'Church Only',
    category: 'General',
    isUrgent: false,
    postType: 'post'
  };

  const handleHeartOptionSelect = (option) => {
    setSelectedHeartOption(option);
    setShowForm(true);
    setShowDropdown(false);
  };

  // Map heart options to post types
  const getPostTypeFromHeartOption = (heartOption) => {
    const mapping = {
      'general': 'post',
      'prayer': 'prayer',
      'testimony': 'testimony',
      'announcement': 'announcement',
      'event': 'event'
    };
    return mapping[heartOption] || 'post';
  };

  const handleCancel = () => {
    setShowForm(false);
    setShowDropdown(false);
    setSelectedHeartOption('');
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form values:', values);
    // Handle form submission here
    setSubmitting(false);
    resetForm();
    setShowForm(false);
    setSelectedHeartOption('');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {selectedHeartOption ? heartOptions.find(opt => opt.value === selectedHeartOption)?.label : "What's on your heart?"}
        </h2>
        <p className="text-gray-600 text-sm">
          {selectedHeartOption 
            ? `Share your ${heartOptions.find(opt => opt.value === selectedHeartOption)?.label.toLowerCase()} with the community`
            : "Share your thoughts, prayers, or announcements with the community"
          }
        </p>
      </div>

      {!showForm ? (
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-72 flex items-center justify-between p-1 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 rounded-lg border border-blue-200 transition-all duration-300 "
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">💭</span>
              <span className="text-gray-700 font-medium">
                {selectedHeartOption ? heartOptions.find(opt => opt.value === selectedHeartOption)?.label : "What's on your heart?"}
              </span>
            </div>
            <span className={`text-gray-400 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}>
              ▼
            </span>
          </button>
          
          {showDropdown && (
            <div className="w-72 absolute top-full left-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {heartOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleHeartOptionSelect(option.value)}
                  className="w-full flex items-center space-x-2 p-1.5 text-left hover:bg-gray-50 transition-all duration-200 hover:scale-105 first:rounded-t-lg last:rounded-b-lg"
                >
                  <span className="text-2xl">{option.icon}</span>
                  <span className="text-gray-700 font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">
              {heartOptions.find(opt => opt.value === selectedHeartOption)?.label}
            </h3>
            <button
              onClick={handleCancel}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              ✕
            </button>
          </div>

      <Formik
        initialValues={{
          ...initialValues,
          postType: getPostTypeFromHeartOption(selectedHeartOption)
        }}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, isSubmitting }) => (
          <Form>
            {/* Post Type Selection */}
            <div className="mb-6">
              <div className="flex space-x-2">
                {postTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setFieldValue('postType', type.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      values.postType === type.id
                        ? 'bg-purple-100 text-purple-700 border border-purple-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <span className="text-lg">{type.icon}</span>
                    <span>{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Title Field */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title (Optional)
              </label>
              <Field
                name="title"
                type="text"
                placeholder="Add a title to your post..."
                className="w-full px-4 py-3 border text-black border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
              />
            </div>

            {/* Content Field */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Share Your Heart <span className="text-red-500">*</span>
              </label>
              <Field
                name="content"
                as="textarea"
                placeholder="What's on your mind? Share your thoughts, prayers, or announcements with the community..."
                rows={4}
                maxLength={1000}
                className="w-full px-4 py-3 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors resize-none"
              />
              <div className="text-right text-xs text-gray-500 mt-1">
                {values.content.length}/1000 characters
              </div>
            </div>

            {/* Post Settings */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Visibility */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  VISIBILITY
                </label>
                <Field
                  name="visibility"
                  as="select"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm bg-white text-black"
                >
                  {visibilityOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Field>
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  CATEGORY
                </label>
                <Field
                  name="category"
                  as="select"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm bg-white text-black"
                >
                  {categoryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Field>
              </div>

              {/* Urgent Flag */}
              <div className="flex items-center pt-6">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <Field
                    name="isUrgent"
                    type="checkbox"
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <span className="text-sm text-gray-700">Mark as urgent</span>
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 cursor-pointer bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 cursor-pointer bg-pink-200 text-pink-800 rounded-lg  transition-colors font-medium disabled:opacity-50"
              >
                {isSubmitting ? 'Sharing...' : 'Share Post'}
              </button>
            </div>
          </Form>
        )}
      </Formik>
        </div>
      )}
    </div>
  );
};

export default CreatePost;
