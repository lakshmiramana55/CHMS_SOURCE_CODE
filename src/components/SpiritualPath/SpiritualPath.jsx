import React, { useState } from "react";

const SpiritualPath = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      icon: "🏠",
      description: "Spiritual journey overview and insights",
    },
    {
      id: "bible-study",
      label: "Bible Study",
      icon: "📖",
      description: "Study the Word and grow in knowledge",
    },
    {
      id: "prayer",
      label: "Prayer",
      icon: "🙏",
      description: "Connect with God through prayer",
    },
    {
      id: "goals",
      label: "Goals",
      icon: "🎯",
      description: "Set and track spiritual goals",
    },
    {
      id: "plans",
      label: "Plans",
      icon: "📅",
      description: "Plan your spiritual activities",
    },
    {
      id: "progress",
      label: "Progress",
      icon: "📊",
      description: "Track your spiritual growth",
    },
    {
      id: "reports",
      label: "Reports",
      icon: "📈",
      description: "View detailed spiritual reports",
    },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Spiritual Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-blue-800 mb-2">
                  Recent Activities
                </h3>
                <p className="text-blue-600 text-sm">
                  Track your spiritual journey
                </p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 mb-2">
                  Prayer Streak
                </h3>
                <p className="text-green-600 text-sm">7 days in a row</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h3 className="font-semibold text-purple-800 mb-2">
                  Bible Reading
                </h3>
                <p className="text-purple-600 text-sm">Genesis 1-3 completed</p>
              </div>
            </div>
          </div>
        );
      case "bible-study":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Bible Study
            </h2>
            <div className="space-y-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Today's Reading
                </h3>
                <p className="text-gray-600">
                  John 3:16 - For God so loved the world...
                </p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Study Notes
                </h3>
                <p className="text-gray-600">
                  Add your insights and reflections here
                </p>
              </div>
            </div>
          </div>
        );
      case "prayer":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Prayer</h2>
            <div className="space-y-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Prayer Requests
                </h3>
                <p className="text-gray-600">Share your prayer needs</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Prayer Journal
                </h3>
                <p className="text-gray-600">Record your prayers and answers</p>
              </div>
            </div>
          </div>
        );
      case "goals":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Spiritual Goals
            </h2>
            <div className="space-y-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Current Goals
                </h3>
                <p className="text-gray-600">
                  Set and track your spiritual objectives
                </p>
              </div>
            </div>
          </div>
        );
      case "plans":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Spiritual Plans
            </h2>
            <div className="space-y-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Weekly Plan
                </h3>
                <p className="text-gray-600">
                  Plan your spiritual activities for the week
                </p>
              </div>
            </div>
          </div>
        );
      case "progress":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Spiritual Progress
            </h2>
            <div className="space-y-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Growth Chart
                </h3>
                <p className="text-gray-600">
                  Track your spiritual development
                </p>
              </div>
            </div>
          </div>
        );
      case "reports":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Spiritual Reports
            </h2>
            <div className="space-y-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Monthly Report
                </h3>
                <p className="text-gray-600">
                  View detailed spiritual analytics
                </p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      {/* Spiritual Path Header */}
      <header className="bg-gradient-to-r from-blue-300 to-blue-100 text-white">
        <div className="w-full px-4 py-2">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="text-xl sm:text-xl"></div>
              <div>
                <span className="text-xl sm:text-xl lg:text-xl font-semibold text-white">
                  Spiritual Path
                </span>
                <p className="text-white text-xs sm:text-sm opacity-90 mt-1">
                  Grow in faith and deepen your relationship with God
                </p>
              </div>
            </div>
         
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-gray-50">
        <div className=" px-4 py-3 pb-3">
          <div className="flex flex-wrap gap-2 sm:gap-3 sm:flex-nowrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex cursor-pointer items-center space-x-2 px-3 py-2 sm:px-3 sm:py-2 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-300 to-blue-300 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"
                }`}
              >
                <span
                  className={`text-base sm:text-lg ${
                    activeTab === tab.id ? "text-white" : "text-gray-600"
                  }`}
                >
                  {tab.icon}
                </span>
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label}</span>
              </button>
            ))}
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mt-3">
            {renderTabContent()}
          </div>
        </div>
        {/* Tab Content */}
      </div>
    </div>
  );
};

export default SpiritualPath;
