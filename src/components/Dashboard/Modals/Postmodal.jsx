'use client';

import { useState } from 'react';
import axios from 'axios';
import { useSWRConfig } from 'swr';
import { toast } from 'react-hot-toast';

const PostModal = ({ onClose }) => {
  const { mutate } = useSWRConfig();
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleFileUpload = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'aradhy');
    try {
      const res = await axios.post(
        'https://api.cloudinary.com/v1_1/dr3nbavjj/image/upload',
        formData
      );
      return res.data.secure_url;
    } catch (error) {
      toast.error('Image upload failed');
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image || !caption) return;

    try {
      setIsUploading(true);
      const imageUrl = await handleFileUpload(image);

      await axios.post(
        '/template/add',
        {
          title: caption,
          image: imageUrl,
          description: caption,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('fashionaryToken')}`,
          }
        }
      );

      mutate('/template/feed');
      toast.success('Post created!');
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create post');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="relative w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200"
        >
          ✕
        </button>

        {/* Modal Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <h2 className="text-xl font-semibold">Create New Post</h2>

          {/* Caption Input */}
          <div>
            <label className="block text-sm font-medium mb-1">Caption</label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write something..."
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              disabled={isUploading}
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium mb-1">Upload Image</label>
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:border-blue-500 text-gray-500">
              {image ? (
                <p className="text-sm truncate">{image.name}</p>
              ) : (
                <>
                  <span className="text-2xl">📷</span>
                  <p className="text-sm">Click to upload</p>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                required
                disabled={isUploading}
              />
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-gray-700 bg-gray-100 hover:bg-gray-200 text-sm"
              disabled={isUploading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 text-sm"
              disabled={isUploading}
            >
              {isUploading ? 'Posting...' : 'Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostModal;
