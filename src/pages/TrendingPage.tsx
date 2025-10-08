import React, { useState, useEffect } from 'react';
import { TrendingUp, Flame, Clock } from 'lucide-react';
import { PostCard } from '../components/post/PostCard';
import { Card } from '../components/ui/Card';
import { supabase, Post } from '../lib/supabase';

type TimeFrame = 'today' | 'week' | 'month' | 'all';

type TrendingPageProps = {
  onPostClick: (postId: string) => void;
  onAuthorClick: (authorId: string) => void;
};

export const TrendingPage: React.FC<TrendingPageProps> = ({ onPostClick, onAuthorClick }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('week');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrendingPosts();
  }, [timeFrame]);

  const loadTrendingPosts = async () => {
    setLoading(true);

    const now = new Date();
    let dateFilter: string | null = null;

    switch (timeFrame) {
      case 'today':
        dateFilter = new Date(now.setDate(now.getDate() - 1)).toISOString();
        break;
      case 'week':
        dateFilter = new Date(now.setDate(now.getDate() - 7)).toISOString();
        break;
      case 'month':
        dateFilter = new Date(now.setMonth(now.getMonth() - 1)).toISOString();
        break;
      case 'all':
        dateFilter = null;
        break;
    }

    let query = supabase
      .from('posts')
      .select(`
        *,
        author:profiles(*),
        tags(*),
        categories(*)
      `)
      .eq('status', 'published');

    if (dateFilter) {
      query = query.gte('published_at', dateFilter);
    }

    query = query.order('view_count', { ascending: false }).limit(20);

    const { data: postsData } = await query;

    if (postsData) {
      setPosts(postsData as Post[]);
    }

    setLoading(false);
  };

  const timeFrameOptions: { value: TimeFrame; label: string; icon: React.ReactNode }[] = [
    { value: 'today', label: 'Today', icon: <Clock className="w-4 h-4" /> },
    { value: 'week', label: 'This Week', icon: <TrendingUp className="w-4 h-4" /> },
    { value: 'month', label: 'This Month', icon: <Flame className="w-4 h-4" /> },
    { value: 'all', label: 'All Time', icon: <TrendingUp className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Flame className="w-8 h-8 text-orange-500" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Trending
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          The most popular posts right now
        </p>
      </div>

      <div className="mb-8">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {timeFrameOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setTimeFrame(option.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                timeFrame === option.value
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {option.icon}
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {!loading && posts.length > 0 && (
        <div className="mb-8">
          <Card className="p-6 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-600 flex items-center justify-center text-white font-bold text-xl">
                  1
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {posts[0].title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  {posts[0].excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{posts[0].view_count.toLocaleString()} views</span>
                  <span>{posts[0].like_count} likes</span>
                  <span>{posts[0].comment_count} comments</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton h-96 rounded-2xl" />
            ))}
          </>
        ) : posts.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No trending posts yet</p>
          </div>
        ) : (
          posts.slice(1).map((post, index) => (
            <div key={post.id} className="relative">
              <div className="absolute -left-3 -top-3 z-10 w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                {index + 2}
              </div>
              <PostCard post={post} onPostClick={onPostClick} onAuthorClick={onAuthorClick} />
            </div>
          ))
        )}
      </div>
    </div>
  );
};
