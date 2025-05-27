"use client";
import React from 'react';

const ProfileCard = ({ activeTab, setActiveTab }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all hover:shadow-xl">
      {/* Header Section */}
      <div className="relative h-48 md:h-56 bg-gradient-to-r from-blue-400 to-purple-500">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <img
          alt="Abstract background"
          src="https://storage.googleapis.com/a1aa/image/1060e6bc-b04b-4b11-1109-cd3fb06fa944.jpg"
          className="w-full h-full object-cover mix-blend-multiply opacity-90"
        />
        {/* Profile Image */}
        <div className="absolute left-1/2 -bottom-20 transform -translate-x-1/2">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-1000" />
            <img
              alt="Amanda Harvey's profile"
              src="https://storage.googleapis.com/a1aa/image/1b2aa30a-d300-4e5c-0114-e59ce055403f.jpg"
              className="w-40 h-40 rounded-full border-4 border-white shadow-xl object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <div className="pt-24 pb-8 text-center px-8">
        <h1 className="text-gray-900 font-bold text-4xl sm:text-5xl tracking-tight mb-1">
          Amanda Harvey
        </h1>
        <p className="text-gray-700 text-2xl font-semibold mb-4">
          Luxury Fashion Designer
        </p>
        <p className="text-gray-600 text-xl font-medium">
          @iam_amanda
        </p>
      </div>

      {/* Navigation Tabs */}
      <nav className="border-t border-gray-100">
        <ul className="flex justify-between -mb-px">
          {['Posts', 'Portfolio', 'Contact'].map((item) => (
            <li key={item} className="flex-1">
              <button
                onClick={() => setActiveTab(item)}
                className={`w-full flex items-center justify-center p-5 text-base font-medium transition-all
                  ${activeTab === item
                    ? 'text-blue-600 border-blue-600 bg-blue-50/50'
                    : 'text-gray-500 hover:text-gray-700 border-transparent hover:bg-gray-50'
                  } border-b-2 h-full`}
              >
                {item}
                {item === 'Portfolio' && (
                  <span className="ml-2 px-2.5 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium">
                    3 New
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default ProfileCard;