// src/components/profile/ProfileHeader.jsx
'use client';
import Image from 'next/image';

export default function ProfileHeader({ user }) {
  return (
    <div className="text-center mb-12">
      <div className="relative w-32 h-32 mx-auto mb-4">
        <Image
          src={user.profile?.avatar || '/default-avatar.jpg'}
          alt={user.username}
          fill
          className="rounded-full object-cover border-4 border-white shadow-lg"
        />
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-2">
        {user.profile?.fullName || user.username}
      </h1>
      <p className="text-xl text-gray-600 mb-4">
        {user.profile?.bio || 'Fashion Designer'}
      </p>
      <div className="flex justify-center space-x-4">
        {user.profile?.social?.portfolioUrl && (
          <a href={user.profile.social.portfolioUrl} 
             className="text-purple-600 hover:text-purple-700"
             target="_blank"
             rel="noopener noreferrer">
            Portfolio
          </a>
        )}
      </div>
    </div>
  );
}