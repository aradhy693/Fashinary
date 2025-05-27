'use client'
import React from 'react';

const ContactSection = ({ formData, handleInputChange }) => {
  return (
    <div className="max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="bg-white rounded-xl shadow-xs p-4 sm:p-7">
        <form>
          {/* Contact Information Section */}
          <div className="grid sm:grid-cols-12 gap-2 sm:gap-4 py-8 first:pt-0 last:pb-0 border-t first:border-transparent border-gray-200">
            <div className="sm:col-span-12">
              <h2 className="text-lg font-semibold text-gray-800">
                Contact Information
              </h2>
            </div>

            {/* Email Input */}
            <div className="sm:col-span-3">
              <label htmlFor="email" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                Email
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="email"
                name="email"
                type="email"
                className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs sm:text-sm rounded-lg focus:border-blue-500 focus:ring-blue-500"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>

            {/* Phone Input */}
            <div className="sm:col-span-3">
              <label htmlFor="phone" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                Phone
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="phone"
                name="phone"
                type="tel"
                className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Social Media Section */}
          <div className="grid sm:grid-cols-12 gap-2 sm:gap-4 py-8 first:pt-0 last:pb-0 border-t first:border-transparent border-gray-200">
            <div className="sm:col-span-12">
              <h2 className="text-lg font-semibold text-gray-800">
                Social Media Links
              </h2>
            </div>

            {/* LinkedIn Input */}
            <div className="sm:col-span-3">
              <label htmlFor="linkedin" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                LinkedIn URL
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="linkedin"
                name="linkedin"
                type="url"
                className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs sm:text-sm rounded-lg focus:border-blue-500 focus:ring-blue-500"
                value={formData.linkedin}
                onChange={handleInputChange}
              />
            </div>

            {/* Twitter Input */}
            <div className="sm:col-span-3">
              <label htmlFor="twitter" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                Twitter URL
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="twitter"
                name="twitter"
                type="url"
                className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs sm:text-sm rounded-lg focus:border-blue-500 focus:ring-blue-500"
                value={formData.twitter}
                onChange={handleInputChange}
              />
            </div>

            {/* Instagram Input */}
            <div className="sm:col-span-3">
              <label htmlFor="instagram" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                Instagram URL
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="instagram"
                name="instagram"
                type="url"
                className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs sm:text-sm rounded-lg focus:border-blue-500 focus:ring-blue-500"
                value={formData.instagram}
                onChange={handleInputChange}
              />
            </div>

            {/* Portfolio URL Input */}
            <div className="sm:col-span-3">
              <label htmlFor="portfolioUrl" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                Portfolio URL
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="portfolioUrl"
                name="portfolioUrl"
                type="url"
                className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs sm:text-sm rounded-lg focus:border-blue-500 focus:ring-blue-500"
                value={formData.portfolioUrl}
                onChange={handleInputChange}
              />
            </div>

            {/* Other Website Input */}
            <div className="sm:col-span-3">
              <label htmlFor="otherWebsite" className="inline-block text-sm font-medium text-gray-500 mt-2.5">
                Other website
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="otherWebsite"
                name="otherWebsite"
                type="url"
                className="py-1.5 sm:py-2 px-3 pe-11 block w-full border-gray-200 shadow-2xs sm:text-sm rounded-lg focus:border-blue-500 focus:ring-blue-500"
                value={formData.otherWebsite}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Save Button */}
          <button
            type="button"
            className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700"
          >
            Save changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactSection;