'use client';
import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { FaHeart, FaRegHeart, FaShareAlt } from 'react-icons/fa';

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
    <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 ease-in-out overflow-hidden">
      {/* Header */}
      <div className="flex items-center px-5 py-4">
        <img
          src={post.user?.profile?.avatar || '/default-avatar.jpg'}
          alt={post.user?.username}
          className="w-12 h-12 rounded-full object-cover border-2 border-gray-100 shadow-sm"
        />
        <div className="ml-4">
          <p className="font-semibold text-gray-800">{post.user?.username}</p>
          {post.user?.expertise?.[0] && (
            <p className="text-xs text-gray-500 capitalize">
              {post.user.expertise[0]}
            </p>
          )}
        </div>
      </div>

      {/* Image */}
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full object-cover max-h-60 transition duration-300 ease-in-out hover:scale-105"
        />
      )}

      {/* Description */}
      <div className="px-6 py-5">
        <p className="text-gray-700 text-sm text-center tracking-wide mb-4">
          {post.description}
        </p>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleLike}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-500 transition"
          >
            {isLiked ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
            <span>{likes}</span>
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-500 transition"
          >
            <FaShareAlt />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;