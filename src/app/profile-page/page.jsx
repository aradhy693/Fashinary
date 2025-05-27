"use client";
import React, { useState } from 'react';
import ProfileCard from '@/components/profile-page/ProfileCard';
import PostsTab from '@/components/profile-page/PostsTab';
import PortfolioTab from '@/components/profile-page/PortfolioTab';
import ContactTab from '@/components/profile-page/ContactTab';
import AboutSection from '@/components/profile-page/AboutSection';

const Page = () => {
  const [activeTab, setActiveTab] = useState('Posts');
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleLike = () => {
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
    setIsLiked(!isLiked);
  };

  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-8">
        <ProfileCard 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AboutSection />
          
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'Posts' && (
              <PostsTab 
                likes={likes}
                isLiked={isLiked}
                handleLike={handleLike}
                handleShare={handleShare}
              />
            )}
            {activeTab === 'Portfolio' && <PortfolioTab />}
            {activeTab === 'Contact' && <ContactTab />}
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default Page;