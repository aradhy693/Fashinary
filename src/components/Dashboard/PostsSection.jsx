'use client'
import React, { useState } from 'react';
import Postcard from '../ui/PostCard';

const PostsSection = ({ setShowPostModal }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [showToast, setShowToast] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // Example mock post object
  const mockPost = {
    _id: '1',
    user: {
      username: 'DemoUser',
      profile: { avatar: '/default-avatar.jpg' }
    },
    likes: 0,
    createdAt: new Date().toISOString(),
    image: 'https://tse3.mm.bing.net/th?id=OIP.eKE8nrMRCK3bdvd62kWJ_wHaEK&pid=Api&P=0&h=180',
    title: 'Demo Post',
    description: 'This is a demo post.'
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header and Create Post Button */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Posts</h1>
        <button
          onClick={() => setShowPostModal(true)}
          className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors duration-200"
          aria-label="Create new post"
        >
          Create Post
        </button>
      </div>

      {/* Post Card */}
      <Postcard post={mockPost} />
      {/* Toast Notification */}
      {showToast && (
        <div
          role="alert"
          className="fixed bottom-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg animate-fade-in-up"
        >
          Link copied to clipboard!
        </div>
      )}
    </div>
  );
};

export default PostsSection;