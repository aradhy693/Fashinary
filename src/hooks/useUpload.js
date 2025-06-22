import { useState } from 'react';
import instance from '@/utils/axios';

export default function useUpload() {
  const [isUploading, setIsUploading] = useState(false);

  const uploadFile = async (file) => {
    // Add file type validation on frontend too
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      console.error('Invalid file type');
      return null;
    }

    if (!file) return null;

    const formData = new FormData();
    formData.append('file', file);

    try {
      setIsUploading(true);
      const response = await instance.post("/user/image-upload", formData);
      return response.data.url;
    } catch (error) {
      console.error('Upload failed:', error.response?.data || error.message);
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  return { uploadFile, isUploading };
}