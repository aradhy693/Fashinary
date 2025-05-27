'use client'
import React from 'react';
import Sidebar from '@/components/Dashboard/Sidebar';
import ProfileSection from '@/components/Dashboard/ProfileSection';
import ContactSection from '@/components/Dashboard/ContactSection';
import PortfolioSection from '@/components/Dashboard/PortfolioSection';
import PostsSection from '@/components/Dashboard/PostsSection';
import SettingsSection from '@/components/Dashboard/SettingsSection';
import PostModal from '@/components/Dashboard/Modals/PostModal';
import PortfolioModal from '@/components/Dashboard/Modals/PortfolioModal';
import axios from '@/utils/axios';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const Page = () => {
  const [activeSection, setActiveSection] = React.useState('profile');
  const [showPostModal, setShowPostModal] = React.useState(false);
  const [showPortfolioModal, setShowPortfolioModal] = React.useState(false);

  const [formData, setFormData] = React.useState({
    // ... initial form state ...
    username: '',
    email: '',
    phone: '',
    newPassword: '',
    confirmPassword: '',
    linkedin: '',
    twitter: '',
    instagram: '',
    facebook: '',
    portfolioTitle: '',
    portfolioDescription: '',
    portfolioImage: '',
    postCaption: '',
    postImage: ''
  });

  const router = useRouter();

  React.useEffect(() => {
    const checkVerification = async () => {
      try {
        const { data } = await axios.get('/user/me');
        if (!data.isVerified) {
          toast.error('Please verify your email address');
          router.push('/verify-email');
        }
      } catch (error) {
        console.error('Verification check failed:', error);
      }
    };
    checkVerification();
  }, []);

  React.useEffect(() => {
    const checkProfile = async () => {
      try {
        const { data } = await axios.get('/user/me');
        if (!data.profile?.fullName) {
          router.push('/dashboard?section=profile');
        } else {
          router.push('/feed');
        }
      } catch (error) {
        console.error('Profile check failed:', error);
      }
    };
    checkProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex max-w-[1280px] w-full h-[900px] rounded-xl shadow-sm bg-white overflow-hidden">
      <Sidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      
      <main className="flex-1 p-8">
        {activeSection === 'profile' && (
          <ProfileSection 
            formData={formData}
            handleInputChange={handleInputChange}
          />
        )}
        
        {activeSection === 'contact' && (
          <ContactSection 
            formData={formData}
            handleInputChange={handleInputChange}
          />
        )}
        
        {activeSection === 'portfolio' && (
          <PortfolioSection setShowPortfolioModal={setShowPortfolioModal} />
        )}
        
        {activeSection === 'posts' && (
          <PostsSection setShowPostModal={setShowPostModal} />
        )}
        
        {activeSection === 'settings' && (
          <SettingsSection 
            formData={formData}
            handleInputChange={handleInputChange}
          />
        )}
        
        {/* Modals */}
        {showPostModal && (
          <PostModal onClose={() => setShowPostModal(false)} />
        )}
        
        {showPortfolioModal && (
          <PortfolioModal onClose={() => setShowPortfolioModal(false)} />
        )}
      </main>
    </div>
  );
};

export default Page;