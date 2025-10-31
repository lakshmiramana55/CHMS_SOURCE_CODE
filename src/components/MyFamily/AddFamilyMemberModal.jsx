import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { MdClose, MdCalendarToday } from 'react-icons/md';
import * as Yup from 'yup';

const AddFamilyMemberModal = ({ isOpen, onClose, onAddMember }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const totalSteps = 3;

  // Step-specific validation schemas
  const getStepValidationSchema = (step) => {
    switch (step) {
      case 1:
        return Yup.object({
          firstName: Yup.string()
            .required('First name is required')
            .min(2, 'First name must be at least 2 characters'),
          lastName: Yup.string()
            .required('Last name is required')
            .min(2, 'Last name must be at least 2 characters'),
          relationship: Yup.string()
            .required('Relationship is required'),
          gender: Yup.string()
            .required('Gender is required'),
          birthDate: Yup.date()
            .required('Birth date is required')
            .max(new Date(), 'Birth date cannot be in the future')
        });
      case 2:
        return Yup.object({
          email: Yup.string()
            .email('Invalid email address')
            .required('Email is required'),
          phone: Yup.string()
            .required('Phone number is required')
            .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format'),
          address: Yup.string()
            .required('Address is required'),
          city: Yup.string()
            .required('City is required'),
          state: Yup.string()
            .required('State is required'),
          zipCode: Yup.string()
            .required('ZIP code is required'),
            // .matches(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code format'),
          emergencyContact: Yup.string()
            .required('Emergency contact is required'),
          emergencyPhone: Yup.string()
            .required('Emergency contact phone is required')
            .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format')
        });
      case 3:
        return Yup.object({
          medicalInfo: Yup.string(),
          allergies: Yup.string(),
          medications: Yup.string()
        });
      default:
        return Yup.object({});
    }
  };

  const fullValidationSchema = Yup.object({
    firstName: Yup.string()
      .required('First name is required')
      .min(2, 'First name must be at least 2 characters'),
    lastName: Yup.string()
      .required('Last name is required')
      .min(2, 'Last name must be at least 2 characters'),
    relationship: Yup.string()
      .required('Relationship is required'),
    gender: Yup.string()
      .required('Gender is required'),
    birthDate: Yup.date()
      .required('Birth date is required')
      .max(new Date(), 'Birth date cannot be in the future'),
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    phone: Yup.string()
      .required('Phone number is required')
      .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format'),
    address: Yup.string()
      .required('Address is required'),
    city: Yup.string()
      .required('City is required'),
    state: Yup.string()
      .required('State is required'),
    // zipCode: Yup.string()
    //   .required('ZIP code is required'),
      // .matches(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code format'),
    emergencyContact: Yup.string()
      .required('Emergency contact is required'),
    emergencyPhone: Yup.string()
      .required('Emergency contact phone is required')
      .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format'),
    medicalInfo: Yup.string(),
    allergies: Yup.string(),
    medications: Yup.string()
  });

  const initialValues = {
    firstName: '',
    lastName: '',
    relationship: '',
    gender: '',
    birthDate: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    emergencyContact: '',
    emergencyPhone: '',
    medicalInfo: '',
    allergies: '',
    medications: ''
  };

  const relationshipOptions = [
    'Spouse',
    'Child',
    'Parent',
    'Sibling',
    'Grandparent',
    'Grandchild',
    'Uncle/Aunt',
    'Nephew/Niece',
    'Cousin',
    'Other'
  ];

  const genderOptions = [
    'Male',
    'Female',
    'Other',
    'Prefer not to say'
  ];

  const stateOptions = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
    'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
    'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
    'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
    'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
    'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
    'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
    'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
    'West Virginia', 'Wisconsin', 'Wyoming'
  ];

  const handleSubmit = (values, { setSubmitting }) => {
    console.log('Form submitted:', values);
    onAddMember(values);
    setSubmitting(false);
    onClose();
    setCurrentStep(1);
  };

  const nextStep = async (values, setFieldTouched, validateForm) => {
    setShowValidation(true);
    
    // Validate current step fields
    const stepSchema = getStepValidationSchema(currentStep);
    const stepFields = Object.keys(stepSchema.fields);
    
    // Touch all fields in current step
    stepFields.forEach(field => {
      setFieldTouched(field, true);
    });
    
    // Validate current step
    const errors = await stepSchema.validate(values, { abortEarly: false }).catch(err => err);
    
    if (errors.errors) {
      // Show validation errors
      return;
    }
    
    // Animate to next step
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
      setIsAnimating(false);
      setShowValidation(false);
    }, 300);
  };

  const prevStep = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(prev => Math.max(prev - 1, 1));
      setIsAnimating(false);
    }, 300);
  };

  const handleClose = () => {
    setCurrentStep(1);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200 rounded-t-2xl">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-blue-400 to-blue-400 bg-clip-text text-transparent">
            Add Family Member
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 cursor-pointer hover:text-gray-600 transition-colors"
          >
            <MdClose className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  step <= currentStep ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {step === 1 ? 'Basic Info' : step === 2 ? 'Contact' : 'Settings'}
                </span>
                {step < 3 && (
                  <div className={`w-8 h-0.5 ml-4 ${
                    step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <Formik
          initialValues={initialValues}
          validationSchema={fullValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, isSubmitting, setFieldTouched, validateForm }) => (
            <Form className="p-6">
              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <div className={`space-y-4 transition-all duration-300 ${isAnimating ? 'opacity-0 transform translate-x-4' : 'opacity-100 transform translate-x-0'}`}>
                  <h3 className="text-lg font-medium text-gray-800 mb-4">Basic Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="firstName"
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                        placeholder="Enter first name"
                      />
                      <ErrorMessage name="firstName" component="div" className="text-red-500 text-xs mt-1" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="lastName"
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                        placeholder="Enter last name"
                      />
                      <ErrorMessage name="lastName" component="div" className="text-red-500 text-xs mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Relationship <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="relationship"
                        as="select"
                        className="w-full text-black px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                      >
                        <option value="">Select Relationship *</option>
                        {relationshipOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </Field>
                      <ErrorMessage name="relationship" component="div" className="text-red-500 text-xs mt-1" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Gender <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="gender"
                        as="select"
                        className="w-full text-black px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                      >
                        <option value="">Select Gender *</option>
                        {genderOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </Field>
                      <ErrorMessage name="gender" component="div" className="text-red-500 text-xs mt-1" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Birth Date <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Field
                        name="birthDate"
                        type="date"
                        className="w-full text-black px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                      />
                      <MdCalendarToday className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                    </div>
                    <ErrorMessage name="birthDate" component="div" className="text-red-500 text-xs mt-1" />
                  </div>
                </div>
              )}

              {/* Step 2: Contact Information */}
              {currentStep === 2 && (
                <div className={`space-y-4 transition-all duration-300 ${isAnimating ? 'opacity-0 transform translate-x-4' : 'opacity-100 transform translate-x-0'}`}>
                  <h3 className="text-lg font-medium text-gray-800 mb-4">Contact Information</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <Field
                      name="email"
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter email address"
                    />
                    <ErrorMessage name="email" component="div" className="text-red-500 text-xs mt-1" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <Field
                      name="phone"
                      type="tel"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter phone number"
                    />
                    <ErrorMessage name="phone" component="div" className="text-red-500 text-xs mt-1" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <Field
                      name="address"
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter street address"
                    />
                    <ErrorMessage name="address" component="div" className="text-red-500 text-xs mt-1" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        City <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="city"
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                        placeholder="Enter city"
                      />
                      <ErrorMessage name="city" component="div" className="text-red-500 text-xs mt-1" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        State <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="state"
                        as="select"
                        className="w-full text-black px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                      >
                        <option value="">Select State</option>
                        {stateOptions.map(state => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </Field>
                      <ErrorMessage name="state" component="div" className="text-red-500 text-xs mt-1" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        ZIP Code <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="zipCode"
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                        placeholder="12345"
                      />
                      <ErrorMessage name="zipCode" component="div" className="text-red-500 text-xs mt-1" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Emergency Contact <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="emergencyContact"
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                        placeholder="Emergency contact name"
                      />
                      <ErrorMessage name="emergencyContact" component="div" className="text-red-500 text-xs mt-1" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Emergency Phone <span className="text-red-500">*</span>
                      </label>
                      <Field
                        name="emergencyPhone"
                        type="tel"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent form-field-focus"
                        placeholder="Emergency contact phone"
                      />
                      <ErrorMessage name="emergencyPhone" component="div" className="text-red-500 text-xs mt-1" />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Additional Settings */}
              {currentStep === 3 && (
                <div className={`space-y-4 transition-all duration-300 ${isAnimating ? 'opacity-0 transform translate-x-4' : 'opacity-100 transform translate-x-0'}`}>
                  <h3 className="text-lg font-medium text-gray-800 mb-4">Additional Settings</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Medical Information
                    </label>
                    <Field
                      name="medicalInfo"
                      as="textarea"
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter any relevant medical information"
                    />
                    <ErrorMessage name="medicalInfo" component="div" className="text-red-500 text-xs mt-1" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Allergies
                    </label>
                    <Field
                      name="allergies"
                      as="textarea"
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="List any known allergies"
                    />
                    <ErrorMessage name="allergies" component="div" className="text-red-500 text-xs mt-1" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Current Medications
                    </label>
                    <Field
                      name="medications"
                      as="textarea"
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="List current medications"
                    />
                    <ErrorMessage name="medications" component="div" className="text-red-500 text-xs mt-1" />
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between mt-4 pt-2 bg-gradient-to-r from-gray-50 to-blue-50 border-t border-gray-200 rounded-b-2xl -mx-6 -mb-6 px-6 pb-4">
                <div className="text-sm text-gray-500">
                  Step {currentStep} of {totalSteps}
                </div>
                <div className="flex space-x-3">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm"
                    >
                      Previous
                    </button>
                  )}
                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={() => nextStep(values, setFieldTouched, validateForm)}
                      className="cursor-pointer px-6 py-2 bg-gradient-to-r from-blue-400 to-blue-400 text-white rounded-lg hover:from-blue-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-2 bg-gradient-to-r from-blue-400 to-blue-400 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
                    >
                      {isSubmitting ? 'Adding...' : 'Add Family Member'}
                    </button>
                  )}
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddFamilyMemberModal;
