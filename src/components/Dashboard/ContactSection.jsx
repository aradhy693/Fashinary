'use client'
import React from 'react';

const ContactSection = ({ formData, handleInputChange }) => {
  return (
    <div className="max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <div className="bg-white rounded-xl shadow-xs p-4 sm:p-7">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Contact Details</h2>
          <p className="text-sm text-gray-600">Keep your contact and social profiles up to date.</p>
        </div>

        <form className="space-y-8">
          {/* Contact Info Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
            <div className="space-y-4">
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                className="py-2 px-3 block w-full border border-gray-200 rounded-lg shadow-2xs text-sm focus:border-blue-500 focus:ring-blue-500"
                value={formData.email}
                onChange={handleInputChange}
              />
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone Number"
                className="py-2 px-3 block w-full border border-gray-200 rounded-lg shadow-2xs text-sm focus:border-blue-500 focus:ring-blue-500"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Social Media Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Social Media Links</h3>
            <div className="space-y-4">
              <input
                id="linkedin"
                name="linkedin"
                type="url"
                placeholder="LinkedIn URL"
                className="py-2 px-3 block w-full border border-gray-200 rounded-lg shadow-2xs text-sm focus:border-blue-500 focus:ring-blue-500"
                value={formData.linkedin}
                onChange={handleInputChange}
              />
              <input
                id="twitter"
                name="twitter"
                type="url"
                placeholder="Twitter URL"
                className="py-2 px-3 block w-full border border-gray-200 rounded-lg shadow-2xs text-sm focus:border-blue-500 focus:ring-blue-500"
                value={formData.twitter}
                onChange={handleInputChange}
              />
              <input
                id="instagram"
                name="instagram"
                type="url"
                placeholder="Instagram URL"
                className="py-2 px-3 block w-full border border-gray-200 rounded-lg shadow-2xs text-sm focus:border-blue-500 focus:ring-blue-500"
                value={formData.instagram}
                onChange={handleInputChange}
              />
              <input
                id="portfolioUrl"
                name="portfolioUrl"
                type="url"
                placeholder="Portfolio URL"
                className="py-2 px-3 block w-full border border-gray-200 rounded-lg shadow-2xs text-sm focus:border-blue-500 focus:ring-blue-500"
                value={formData.portfolioUrl}
                onChange={handleInputChange}
              />
              <input
                id="otherWebsite"
                name="otherWebsite"
                type="url"
                placeholder="Other Website"
                className="py-2 px-3 block w-full border border-gray-200 rounded-lg shadow-2xs text-sm focus:border-blue-500 focus:ring-blue-500"
                value={formData.otherWebsite}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-6 border-t">
            <button
              type="button"
              className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactSection;