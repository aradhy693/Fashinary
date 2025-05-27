'use client';
import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const PostCard = ({ post }) => {
  const [likes, setLikes] = useState(post.likes || 0);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = async () => {
    try {
      const newLikes = isLiked ? likes - 1 : likes + 1;
      setLikes(newLikes);
      setIsLiked(!isLiked);

      await axios.post(`/api/template/${post._id}/like`, {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to like post');
      setLikes(likes);
      setIsLiked(!isLiked);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/post/${post._id}`);
    toast.success('Link copied to clipboard!');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="flex items-center p-4">
        <img
          src={post.user?.profile?.avatar || '/default-avatar.jpg'}
          alt={post.user?.username}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="ml-3">
          <p className="font-semibold">{post.user?.username}</p>
          {post.user?.expertise?.[0] && (
            <p className="text-sm text-gray-500 capitalize">
              {post.user.expertise[0]}
            </p>
          )}
        </div>
      </div>
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full object-cover"
          style={{ maxHeight: 240 }}
        />
      )}
      <div className="px-6 py-6">
        <p className="text-gray-700 text-center text-sm mb-5 tracking-wide max-w-md mx-auto">
          {post.description}
        </p>
        <div className="flex justify-center">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-full px-6 py-3 hover:bg-gray-100 transition ${isLiked ? 'text-red-500' : ''}`}
            type="button"
          >
            <span>♥ {likes}</span>
          </button>
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-full px-6 py-3 hover:bg-gray-100 transition"
            type="button"
          >
            <span>Share</span>
            <i className="fas fa-share" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;