import PostCard from '@/components/ui/PostCard';

export default function PostGrid({ posts }) {
  if (!posts?.length) return (
    <div className="text-center text-gray-500 py-8">
      No posts available
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <PostCard 
          key={post._id} 
          post={post}
          showAuthor={false}
        />
      ))}
    </div>
  );
}