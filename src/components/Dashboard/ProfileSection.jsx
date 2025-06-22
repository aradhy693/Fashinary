'use client'
import React, { useState } from 'react';
import { useFormik } from 'formik';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import useUpload from '../../hooks/useUpload';
import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
  fullName: Yup.string().required('Required'),
  category: Yup.string().required('Select a category'),
  about: Yup.string().max(500, 'Max 500 characters'),
});

const ProfileSection = () => {
  const { uploadFile, isUploading } = useUpload();
  const [profileImage, setProfileImage] = useState('');

  // Enhanced form submission handler
  const handleSubmit = async (values) => {
    try {
      await axios.put(
        '/user/update',
        {
          profile: {
            ...values,
            avatar: profileImage,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      toast.success('Profile updated!');
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const formik = useFormik({
    initialValues: {
      fullName: '',
      category: '',
      about: '',
    },
    validationSchema,
    onSubmit: handleSubmit,
  });

  const handleImageUpload = async (e) => {
    console.log('Image upload triggered');
    const file = e.target.files[0];
    if (!file) return;
    console.log('Selected file:', file);
    const url = await uploadFile(file);
    if (url) setProfileImage(url);
  };

  return (
    <div className="max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      <form onSubmit={formik.handleSubmit}>
        <div className="bg-white rounded-xl shadow-xs p-4 sm:p-7">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800">Profile</h2>
            <p className="text-sm text-gray-600">
              Update your photo, name, category, and profile information.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid sm:grid-cols-12 gap-4 sm:gap-6">
            {/* Profile Photo */}
            <div className="sm:col-span-3">
              <label className="inline-block text-sm text-gray-800 mt-2.5">Profile photo</label>
            </div>
            <div className="sm:col-span-9">
              <div className="flex items-center gap-5">
                <img
                  className="inline-block size-20 rounded-full ring-2 ring-white"
                  src={profileImage || "https://preline.co/assets/img/160x160/img1.jpg"}
                  alt="Avatar"
                />
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-2xs hover:bg-gray-50 cursor-pointer">
                    <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                    </svg>
                    Upload
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={isUploading} />
                  </label>
                  <button
                    type="button"
                    onClick={() => setProfileImage('')}
                    className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-red-500 shadow-2xs hover:bg-gray-50"
                    disabled={isUploading}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>

            {/* Full Name */}
            <div className="sm:col-span-3">
              <label htmlFor="fullName" className="inline-block text-sm text-gray-800 mt-2.5">
                Full name
              </label>
            </div>
            <div className="sm:col-span-9">
              <input
                id="fullName"
                name="fullName"
                type="text"
                className="py-2 px-3 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="Enter your full name"
                value={formik.values.fullName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.fullName && formik.errors.fullName && (
                <div className="text-xs text-red-500 mt-1">{formik.errors.fullName}</div>
              )}
            </div>

            {/* Category */}
            <div className="sm:col-span-3">
              <label htmlFor="category" className="inline-block text-sm text-gray-800 mt-2.5">
                Design Category
              </label>
            </div>
            <div className="sm:col-span-9">
              <select
                id="category"
                name="category"
                className="py-2 px-3 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                value={formik.values.category}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="" disabled>-- Choose your design specialization --</option>
                <optgroup label="👗 Design Specialization">
                  <option value="haute-couture">Haute Couture</option>
                  <option value="ready-to-wear">Ready-to-Wear</option>
                  <option value="bridal">Bridal Wear</option>
                  <option value="menswear">Menswear</option>
                  <option value="womenswear">Womenswear</option>
                  <option value="kidswear">Kidswear</option>
                  <option value="streetwear">Streetwear / Urban Fashion</option>
                  <option value="traditional">Traditional / Ethnic Wear</option>
                </optgroup>
              </select>
              {formik.touched.category && formik.errors.category && (
                <div className="text-xs text-red-500 mt-1">{formik.errors.category}</div>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Choose the category that best describes your primary area of work
              </p>
            </div>

            {/* About */}
            <div className="sm:col-span-3">
              <label htmlFor="about" className="inline-block text-sm text-gray-800 mt-2.5">
                About
              </label>
            </div>
            <div className="sm:col-span-9">
              <textarea
                id="about"
                name="about"
                className="py-2 px-3 block w-full border-gray-200 rounded-lg sm:text-sm focus:border-blue-500 focus:ring-blue-500"
                rows="6"
                placeholder="Describe your work and experience"
                value={formik.values.about}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              ></textarea>
              {formik.touched.about && formik.errors.about && (
                <div className="text-xs text-red-500 mt-1">{formik.errors.about}</div>
              )}
            </div>
          </div>

          {/* Submit */}
          <div className="mt-6 flex justify-center">
            <button
              type="submit"
              className="py-3 px-6 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700"
              disabled={isUploading || formik.isSubmitting}
            >
              {formik.isSubmitting ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProfileSection;