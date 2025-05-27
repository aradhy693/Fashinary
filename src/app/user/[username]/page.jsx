'use client';
import useSWR from 'swr';
import { useParams } from 'next/navigation';
import ProfileHeader from '@/components/profile/ProfileHeader';
import ProfileTabs from '@/components/profile/ProfileTabs';
import ProfileSkeleton from '@/components/profile/ProfileSkeleton';

export default function PublicProfile() {
  const { username } = useParams();
  const { data: user, error } = useSWR(`/api/user/${username}`);
  const { data: posts } = useSWR(`/api/template/user/${username}`);
  const { data: portfolios } = useSWR(`/api/portfolio/user/${username}`);

  if (error) return <div>Failed to load profile</div>;
  if (!user) return <ProfileSkeleton />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <ProfileHeader user={user} />
      
      <ProfileTabs 
        aboutContent={{
          bio: user.profile?.bio,
          expertise: user.expertise,
          location: user.profile?.location,
          education: "Parsons School of Design"
        }}
        contactInfo={{
          email: user.email,
          social: user.profile?.social,
          portfolioUrl: user.profile?.portfolioUrl
        }}
        portfolios={portfolios}
        posts={posts}
      />
    </div>
  );
}