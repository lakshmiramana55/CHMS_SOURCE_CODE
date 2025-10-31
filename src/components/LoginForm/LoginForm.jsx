import React, { useState } from 'react';
import ChurchLogo from './ChurchLogo';
import logo from '../../../public/assets/images/photo-1548625149-fc4a29cf7092.jpeg'
import video from '../../../public/assets/images/video1.mp4'
import { useAuthStore } from '../../stores';

const LoginForm = ({ onLogin, onLoadingChange }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [praiseMessage, setPraiseMessage] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  // Zustand store
  const { login, isLoading, error, clearError } = useAuthStore();

  const praiseMessages = [
    "Praise the Lord! 🙏",
    "Blessed be His name! ✨",
    "Glory to God! 🌟",
    "Hallelujah! 🙌",
    "God is good! 💫",
    "Amen! 🙏",
    "Jesus saves! ✝️",
    "In His name! ⛪",
    "God's grace! 🕊️",
    "Christ is King! 👑"
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onLoadingChange(true);
    clearError();
    
    // Show Christian-themed loading message
    const randomPraise = praiseMessages[Math.floor(Math.random() * praiseMessages.length)];
    setPraiseMessage(randomPraise);
    
    try {
      // Call the login API through Zustand store
      await login({
        email: formData.email,
        password: formData.password,
      });

      // Login successful - navigate to dashboard
      onLoadingChange(false);
      onLogin();
      
    } catch (error) {
      // Login failed - error is handled by Zustand store
      onLoadingChange(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center pt-15">
      {/* Header */}
      <div className="text-center mb-8 animate-fade-in relative">
        {/* Decorative Christian icons around header */}
        {/* <div className="absolute -top-2 left-8 text-lg animate-gentle-sway animate-holy-glow">✝️</div>
        <div className="absolute -top-2 right-8 text-lg animate-gentle-sway animate-holy-glow holy-delay-2">🕊️</div>
        <div className="absolute top-4 left-4 text-sm animate-gentle-sway animate-holy-glow holy-delay-4">👼</div>
        <div className="absolute top-4 right-4 text-sm animate-gentle-sway animate-holy-glow holy-delay-6">✟</div> */}
        
        <span className="text-2xl font-semibold text-gray-900 mb-2">
          Welcome to Grace Community Church
        </span>
        <p className="text-gray-600 text-sm">
          Sign in to access your spiritual journey
        </p>
        {/* Small cross in the text */}
        {/* <div className="text-base mt-2 animate-gentle-sway animate-holy-glow">✝️</div> */}
      </div>


      {/* Success Animation - Jesus Christ Portrait */}
     

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md">
    
        <div >
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="text-gray-700 w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:shadow-md"
            placeholder="Enter your email"
            disabled={isLoading}
          />
        </div>
        <div >
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="text-gray-700 w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:shadow-md pr-12"
              placeholder="Enter your password"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              disabled={isLoading}
            >
              {showPassword ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg animate-fade-in">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <p className="text-sm font-medium">{error}</p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between animate-fade-in-delayed">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleInputChange}
              className="h-4 w-4 text-blue-600 bg-blue-700 focus:ring-blue-500 border-gray-300 rounded transition-all duration-300"
              disabled={isLoading}
            />
            <span className="ml-2 text-sm text-gray-700">Remember me</span>
          </label>
          <span className="text-sm text-blue-600 cursor-pointer hover:text-blue-700 hover:underline transition-colors">
            Forgot password?
          </span>
        </div>

        <div className="flex justify-center"> 
        <button 
          type="submit"
          disabled={isLoading}
          className={`relative overflow-hidden bg-gradient-to-r from-blue-300 to-blue-200 text-black py-2 px-6 rounded-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-offset-2 ${
            isLoading ? 'opacity-90 cursor-not-allowed' : ''
          }`}
        >
          {/* Video Background for Loading */}
          {isLoading && (
            <div className="absolute inset-0 overflow-hidden rounded-xl">
              <video 
                src={video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/80 to-blue-600/80"></div>
            </div>
          )}
          
          {/* Shimmer Effect */}
          {isLoading && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer z-10"></div>
          )}
          
          {isLoading ? (
            <div className="flex items-center justify-center space-x-3 relative z-20">
              {/* Beautiful Cross Loader */}
              <div className="relative">
                <div className="w-6 h-6 border-3 border-white/40 border-t-white rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-lg text-white animate-pulse drop-shadow-lg">✝️</div>
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 text-lg text-white/30 animate-ping">✝️</div>
              </div>
              
              {/* Loading Text with Animation */}
              <div className="flex flex-col items-center">
                <span className="text-white font-medium text-base animate-pulse drop-shadow-lg">
                  {praiseMessage || "Connecting..."}
                </span>
                <div className="flex space-x-1 mt-1">
                  <div className="w-1 h-1 bg-white/80 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-white/80 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-1 h-1 bg-white/80 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-lg">Sign In</span>
              {/* <div className="text-lg">🙏</div> */}
            </div>
          )}
        </button>
        </div>
      </form>

      {/* Church Logo */}
     
    </div>
  );
};

export default LoginForm;
