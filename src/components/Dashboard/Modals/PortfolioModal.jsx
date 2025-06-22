'use client'
import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import useSWR, { mutate as globalMutate } from 'swr';

// Dummy upload hook for demonstration; replace with your actual upload logic
const useUpload = () => ({
  uploadFile: async (file, { onUploadProgress }) => {
    // Simulate upload and return a dummy URL
    return new Promise((resolve) => {
      let loaded = 0;
      const total = file.size || 100;
      const interval = setInterval(() => {
        loaded += total / 10;
        if (onUploadProgress) onUploadProgress({ loaded, total });
        if (loaded >= total) {
          clearInterval(interval);
          resolve(URL.createObjectURL(file));
        }
      }, 50);
    });
  }
});

const PortfolioModal = ({ onClose }) => {
  const [files, setFiles] = useState([]);
  const [portfolioTitle, setPortfolioTitle] = useState('');
  const [portfolioDescription, setPortfolioDescription] = useState('');
  const [uploadProgress, setUploadProgress] = useState({});
  const { uploadFile } = useUpload();
  const { mutate } = useSWR('/api/portfolio');

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleUpload = async () => {
    try {
      const imageUrls = [];
      for (const file of files) {
        const url = await uploadFile(file, {
          onUploadProgress: progress => {
            setUploadProgress(prev => ({
              ...prev,
              [file.name]: Math.round((progress.loaded * 100) / progress.total)
            }));
          }
        });
        imageUrls.push(url);
      }

      await axios.post('http://localhost:5000/api/portfolio', {
        title: portfolioTitle,
        description: portfolioDescription,
        images: imageUrls
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('fashionaryToken')}`
        }
      });

      mutate && mutate();
      globalMutate('/api/portfolio');
      onClose();
    } catch (error) {
      toast.error('Portfolio creation failed');
    }
  };

  return (
    <div
      id="portfolio-modal"
      className="hs-overlay fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50"
      role="dialog"
      aria-labelledby="portfolio-modal-label"
    >
      <div className="relative w-full max-w-lg mx-auto mt-24 bg-white rounded-xl shadow-lg transition-all">
        <div className="absolute top-2 right-2">
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200"
            aria-label="Close"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4" id="portfolio-modal-label">
            Add Portfolio Collection
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Collection Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter collection name"
                required
                value={portfolioTitle}
                onChange={e => setPortfolioTitle(e.target.value)}
              />
              <label className="block text-sm font-medium mb-2 mt-4">
                Description
              </label>
              <textarea
                className="w-full px-4 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter description"
                value={portfolioDescription}
                onChange={e => setPortfolioDescription(e.target.value)}
              />
              <label className="block text-sm font-medium mb-2 mt-4">
                Upload Files
              </label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:border-blue-500">
                  {files.length > 0 ? (
                    <p className="text-sm text-gray-600">
                      {files.length} files selected
                    </p>
                  ) : (
                    <>
                      <span className="text-2xl">📁</span>
                      <p className="text-sm text-gray-600 mt-2">
                        Drag & drop or click to upload
                      </p>
                    </>
                  )}
                  <input
                    type="file"
                    className="hidden"
                    multiple
                    onChange={handleFileChange}
                    accept="image/*, .pdf, .psd, .ai"
                  />
                </label>
              </div>
              {/* Progress display */}
              <div className="mt-2 space-y-1">
                {files.map(file => (
                  <div key={file.name} className="flex items-center justify-between">
                    <span className="text-sm">{file.name}</span>
                    <span className="text-sm">
                      {uploadProgress[file.name] ? `${uploadProgress[file.name]}%` : 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleUpload}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                disabled={!files.length}
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioModal;