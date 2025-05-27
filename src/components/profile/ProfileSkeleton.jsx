// src/components/profile/ProfileSkeleton.jsx
'use client';

export default function ProfileSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse">
      <div className="text-center mb-12">
        <div className="w-32 h-32 mx-auto mb-4 bg-gray-200 rounded-full" />
        <div className="h-8 bg-gray-200 w-1/3 mx-auto mb-4 rounded" />
        <div className="h-4 bg-gray-200 w-1/2 mx-auto mb-4 rounded" />
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="h-6 bg-gray-200 w-1/4 rounded" />
          <div className="h-4 bg-gray-200 w-full rounded" />
          <div className="h-4 bg-gray-200 w-3/4 rounded" />
        </div>
        <div className="space-y-4">
          <div className="h-6 bg-gray-200 w-1/4 rounded" />
          <div className="h-4 bg-gray-200 w-full rounded" />
        </div>
      </div>
    </div>
  );
}