import { useState } from 'react';
import PortfolioGrid from '@/components/ui/PortfolioGrid';
import PostGrid from '@/components/ui/PostGrid';

export default function ProfileTabs({ aboutContent, contactInfo, portfolios, posts }) {
  const [activeTab, setActiveTab] = useState('about');
  const tabs = ['about', 'portfolio', 'posts', 'contact'];

  return (
    <div className="mt-8 border-b border-gray-200">
      <div className="flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 px-1 capitalize ${
              activeTab === tab
                ? 'border-b-2 border-purple-600 text-purple-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="py-8">
        {activeTab === 'about' && (
          <AboutTab content={aboutContent} />
        )}

        {activeTab === 'portfolio' && (
          <PortfolioGrid portfolios={portfolios} />
        )}

        {activeTab === 'posts' && (
          <PostGrid posts={posts} />
        )}

        {activeTab === 'contact' && (
          <ContactTab info={contactInfo} />
        )}
      </div>
    </div>
  );
}