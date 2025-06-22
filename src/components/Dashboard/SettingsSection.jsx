'use client';
import React from 'react';

const SettingsSection = ({ formData, handleInputChange }) => {
  return (
    <div className="max-w-2xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="bg-white rounded-xl shadow-xs p-4 sm:p-7">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Account Settings
          </h2>
          <p className="text-sm text-gray-600">
            Update your account information.
          </p>
        </div>

        <form>
          {/* Username Section */}
          <div className="py-6 border-t first:border-transparent border-gray-200">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <div className="space-y-3 sm:space-y-0 sm:flex sm:gap-3">
              <input
                id="username"
                name="username"
                type="text"
                className="py-1.5 sm:py-2 px-3 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter username"
                value={formData.username || ''}
                onChange={handleInputChange}
              />
              <input
                type="text"
                className="py-1.5 sm:py-2 px-3 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="Confirm username"
              />
            </div>
          </div>

          {/* Email Section */}
          <div className="py-6 border-t border-gray-200">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Update Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="py-1.5 sm:py-2 px-3 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter new email"
              value={formData.email || ''}
              onChange={handleInputChange}
            />
          </div>

          {/* Password Section */}
          <div className="py-6 border-t border-gray-200">
            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-2">
              Change Password
            </label>
            <input
              id="newPassword"
              name="newPassword"
              type="password"
              className="py-1.5 sm:py-2 px-3 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Enter new password"
              value={formData.newPassword || ''}
              onChange={handleInputChange}
            />
          </div>

          {/* Buttons */}
          <div className="mt-6 flex justify-end gap-x-2">
            <button
              type="button"
              className="py-1.5 sm:py-2 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-2xs hover:bg-gray-50 focus:outline-hidden focus:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-1.5 sm:py-2 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsSection;