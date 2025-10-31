import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import DemoAccounts from "../components/DemoAccounts";

import logo from "../../public/assets/images/photo-1548625149-fc4a29cf7092.jpeg";
import video from "../../public/assets/images/video1.mp4";
const LoginPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden backdrop-blur-sm">
      {/* Floating Christian Icons Background - Outside Card */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Top Area Floating Crosses */}
        <div className="absolute top-10 left-10 text-3xl text-blue-600 animate-float-up animate-holy-glow holy-delay-1">✝️</div>
        <div className="absolute top-20 right-20 text-2xl text-blue-500 animate-float-up animate-gentle-sway holy-delay-2">✟</div>
        <div className="absolute top-40 left-32 text-2xl text-blue-700 animate-float-up animate-holy-glow holy-delay-3">✞</div>
        <div className="absolute top-60 right-40 text-xl text-blue-400 animate-float-up animate-gentle-sway holy-delay-4">✚</div>
        <div className="absolute top-80 left-60 text-2xl text-blue-600 animate-float-up animate-holy-glow holy-delay-5">✝️</div>
        <div className="absolute top-100 right-60 text-xl text-blue-500 animate-float-up animate-gentle-sway holy-delay-6">✟</div>
        
        {/* Left Side Floating Doves */}
        <div className="absolute top-80 left-20 text-2xl text-gray-400 animate-float-up animate-dove-fly holy-delay-5">🕊️</div>
        <div className="absolute top-96 right-10 text-3xl text-gray-500 animate-float-up animate-dove-fly holy-delay-6">🕊️</div>
        <div className="absolute top-120 left-40 text-xl text-gray-300 animate-float-up animate-dove-fly holy-delay-7">🕊️</div>
        <div className="absolute top-140 right-30 text-2xl text-gray-400 animate-float-up animate-dove-fly holy-delay-8">🕊️</div>
        
        {/* Right Side Floating Angels */}
        <div className="absolute top-32 left-60 text-xl text-yellow-400 animate-float-up animate-angel-float holy-delay-7">👼</div>
        <div className="absolute top-52 right-60 text-2xl text-yellow-300 animate-float-up animate-angel-float holy-delay-8">👼</div>
        <div className="absolute top-72 left-80 text-xl text-yellow-500 animate-float-up animate-angel-float holy-delay-1">👼</div>
        <div className="absolute top-88 right-80 text-lg text-yellow-400 animate-float-up animate-angel-float holy-delay-2">👼</div>
        <div className="absolute top-110 left-100 text-2xl text-yellow-300 animate-float-up animate-angel-float holy-delay-3">👼</div>
        <div className="absolute top-130 right-100 text-xl text-yellow-500 animate-float-up animate-angel-float holy-delay-4">👼</div>
        
        {/* Bottom Area Crosses */}
        <div className="absolute bottom-20 left-20 text-2xl text-blue-500 animate-float-up animate-holy-glow holy-delay-1">✝️</div>
        <div className="absolute bottom-40 right-20 text-xl text-blue-600 animate-float-up animate-gentle-sway holy-delay-2">✟</div>
        <div className="absolute bottom-60 left-40 text-2xl text-blue-400 animate-float-up animate-holy-glow holy-delay-3">✞</div>
        <div className="absolute bottom-80 right-40 text-xl text-blue-700 animate-float-up animate-gentle-sway holy-delay-4">✚</div>
        
        {/* Holy Fall Animation - More Icons */}
        <div className="absolute top-0 left-1/4 text-lg text-blue-300 animate-holy-fall holy-delay-1">✝️</div>
        <div className="absolute top-0 left-1/3 text-base text-blue-400 animate-holy-fall holy-delay-3">✟</div>
        <div className="absolute top-0 left-1/2 text-base text-blue-500 animate-holy-fall holy-delay-5">✞</div>
        <div className="absolute top-0 left-2/3 text-lg text-blue-600 animate-holy-fall holy-delay-7">✚</div>
        <div className="absolute top-0 right-1/4 text-base text-gray-300 animate-holy-fall holy-delay-2">🕊️</div>
        <div className="absolute top-0 right-1/3 text-lg text-gray-400 animate-holy-fall holy-delay-4">🕊️</div>
        <div className="absolute top-0 right-1/2 text-base text-yellow-300 animate-holy-fall holy-delay-6">👼</div>
        <div className="absolute top-0 right-2/3 text-lg text-yellow-400 animate-holy-fall holy-delay-8">👼</div>
        
        {/* Additional Side Icons */}
        <div className="absolute top-1/4 left-5 text-xl text-blue-500 animate-gentle-sway animate-holy-glow holy-delay-1">✝️</div>
        <div className="absolute top-1/2 left-8 text-lg text-gray-400 animate-dove-fly holy-delay-3">🕊️</div>
        <div className="absolute top-3/4 left-6 text-xl text-yellow-400 animate-angel-float holy-delay-5">👼</div>
        <div className="absolute top-1/4 right-5 text-lg text-blue-600 animate-gentle-sway holy-delay-2">✟</div>
        <div className="absolute top-1/2 right-8 text-xl text-gray-500 animate-dove-fly holy-delay-4">🕊️</div>
        <div className="absolute top-3/4 right-6 text-lg text-yellow-300 animate-angel-float holy-delay-6">👼</div>
      </div>
      
      <div className="w-[950px] max-w-6xl relative z-10">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div
              className="h-[550px] bg-cover bg-center shadow-lg relative overflow-hidden"
              style={{ backgroundImage: `url(${logo})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-transparent"></div>
              {/* Floating Christian icons in the image */}
              {/* <div className="absolute top-20 right-8 text-2xl animate-gentle-sway animate-holy-glow">✝️</div>
              <div className="absolute top-40 left-8 text-xl animate-gentle-sway animate-holy-glow holy-delay-2">🕊️</div>
              <div className="absolute bottom-32 right-12 text-lg animate-gentle-sway animate-holy-glow holy-delay-4">👼</div>
              <div className="absolute bottom-20 left-12 text-xl animate-gentle-sway animate-holy-glow holy-delay-6">✟</div>
              <div className="absolute top-60 left-16 text-lg animate-gentle-sway animate-holy-glow holy-delay-8">✞</div>
              <div className="absolute top-80 right-16 text-lg animate-gentle-sway animate-holy-glow holy-delay-1">✚</div> */}
              
              {/* <div className="absolute bottom-4 left-4 text-white">
                <div className="text-sm font-medium opacity-90">"For where two or three gather in my name, there am I with them."</div>
                <div className="text-xs opacity-75 mt-1">- Matthew 18:20</div>
                Small cross decoration
                <div className="text-lg mt-2 animate-gentle-sway animate-holy-glow">✝️</div>
              </div> */}
            </div>

            {/* Login Form Section */}
            <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 p-8 relative shadow-inner border-l border-blue-200">
              {/* Decorative background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 text-4xl text-blue-400 animate-gentle-sway">✝️</div>
                <div className="absolute bottom-4 left-4 text-3xl text-blue-300 animate-gentle-sway holy-delay-2">🕊️</div>
                <div className="absolute top-1/2 right-8 text-2xl text-blue-200 animate-gentle-sway holy-delay-4">👼</div>
                <div className="absolute top-1/4 left-8 text-xl text-blue-300 animate-gentle-sway holy-delay-6">✟</div>
                <div className="absolute bottom-1/4 right-4 text-lg text-blue-200 animate-gentle-sway holy-delay-8">✞</div>
              </div>
              
              <div className="relative z-10">
                <LoginForm 
                  onLogin={() => navigate('/dashboard')} 
                  onLoadingChange={setIsLoading}
                />
              </div>
            </div>

            {/* Demo Accounts Section */}
            {/* <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-4">
              <DemoAccounts />
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
