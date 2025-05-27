'use client'
import React from 'react';

const SettingsSection = ({ formData, handleInputChange }) => {
  return (
    <div className="max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="bg-white rounded-xl shadow-xs p-4 sm:p-7">
        <form>
          {/* Account Center Section */}
          <div className="grid sm:grid-cols-12 gap-2 sm:gap-4 py-8 first:pt-0 last:pb-0 border-t first:border-transparent border-gray-200">
            <div className="sm:col-span-12">
              <h2 className="text-lg font-semibold text-gray-800">Account Center</h2>
            </div>

            {/* Username Field */}
            <div className="sm:col-span-3">
              <label htmlFor="username" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                Username
              </label>
            </div>
            <div className="sm:col-span-9">
              <div className="sm:flex gap-2">
                <input
                  id="username"
                  name="username"
                  type="text"
                  className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                  placeholder="Enter username"
                  value={formData.username || ''}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500 mt-2 sm:mt-0"
                  placeholder="Confirm username"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="sm:col-span-3">
              <label htmlFor="email" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                Update Email
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="email"
                name="email"
                type="email"
                className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs sm:text-sm rounded-lg focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter new email"
                value={formData.email || ''}
                onChange={handleInputChange}
              />
            </div>

            {/* Password Field */}
            <div className="sm:col-span-3">
              <label htmlFor="newPassword" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                Change Password
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="newPassword"
                name="newPassword"
                type="password"
                className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter new password"
                value={formData.newPassword || ''}
                onChange={handleInputChange}
              />
            </div>

            {/* Submit Button */}
            <div className="sm:col-span-12 mt-6">
              <button
                type="button"
                className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsSection;