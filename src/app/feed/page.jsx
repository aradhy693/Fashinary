'use client';
import useSWRInfinite from 'swr/infinite';
import PostCard from '@/components/ui/PostCard';
import Button from '@/components/ui/Button';
import { SkeletonPost } from '@/components/ui/SkeletonPost';

const PAGE_SIZE = 6;

const getKey = (pageIndex, previousPageData) => {
  if (previousPageData && !previousPageData.nextPage) return null;
  return `/api/template/feed?page=${pageIndex + 1}&limit=${PAGE_SIZE}`;
};

const fetcher = url => fetch(url).then(res => res.json());

export default function FeedPage() {
  const { data, size, setSize, isValidating } = useSWRInfinite(getKey, fetcher);

  const posts = data ? [].concat(...data.map(page => page.posts)) : [];
  const isLoadingMore = isValidating && size > 1;
  const isEmpty = data?.[0]?.posts?.length === 0;
  const isReachingEnd = data && data[data.length - 1]?.nextPage === false;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Designer Feed</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map(post => (
          <PostCard key={post._id} post={post} />
        ))}
        
        {isValidating && !isLoadingMore && 
          Array(PAGE_SIZE).fill().map((_, i) => (
            <SkeletonPost key={i} />
          ))
        }
      </div>

      {!isReachingEnd && (
        <div className="flex justify-center mt-8">
          <Button
            onClick={() => setSize(size + 1)}
            disabled={isLoadingMore || isReachingEnd}
            isLoading={isLoadingMore}
            className="w-full sm:w-auto"
          >
            {isLoadingMore ? 'Loading...' : 'Load More'}
          </Button>
        </div>
      )}
    </div>
  );
}