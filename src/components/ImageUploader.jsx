// components/ImageUploader.jsx
'use client';
import { useState } from 'react';

const ImageUploader = ({ onUpload }) => {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Generate preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);

      // Notify parent about file selection
      if (typeof onUpload === 'function') {
        onUpload(file);
      }
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">Upload Image</label>
      <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
        {preview ? (
          <img src={preview} alt="Preview" className="max-h-48 mx-auto mb-4" />
        ) : (
          <div className="text-gray-400">
            <p>Drag & drop or click to upload</p>
            <p className="text-xs mt-2">Recommended size: 1200x800px</p>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          id="upload-input"
        />
        <label
          htmlFor="upload-input"
          className="inline-block px-4 py-2 mt-4 text-sm bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200"
        >
          Choose File
        </label>
      </div>
    </div>
  );
};

export default ImageUploader;