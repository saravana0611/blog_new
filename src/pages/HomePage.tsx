import React, { useState, useEffect } from 'react';
import { TrendingUp, Sparkles } from 'lucide-react';
import { PostCard } from '../components/post/PostCard';
import { Card } from '../components/ui/Card';
import { supabase, Post, Category } from '../lib/supabase';

type HomePageProps = {
  onPostClick: (postId: string) => void;
  onAuthorClick: (authorId: string) => void;
};

export const HomePage: React.FC<HomePageProps> = ({ onPostClick, onAuthorClick }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [featuredPosts, setFeaturedPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [selectedCategory]);

  const loadData = async () => {
    setLoading(true);

    const { data: postsData } = await supabase
      .from('posts')
      .select(`
        *,
        author:profiles(*),
        tags(*),
        categories(*)
      `)
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(20);

    if (postsData) {
      setPosts(postsData as Post[]);
      setFeaturedPosts(postsData.slice(0, 3) as Post[]);
    }

    const { data: categoriesData } = await supabase
      .from('categories')
      .select('*')
      .order('post_count', { ascending: false })
      .limit(10);

    if (categoriesData) {
      setCategories(categoriesData);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            AI Spotlight
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <>
              {[1, 2, 3].map((i) => (
                <div key={i} className="skeleton h-96 rounded-2xl" />
              ))}
            </>
          ) : (
            featuredPosts.map((post) => (
              <PostCard key={post.id} post={post} variant="featured" onPostClick={onPostClick} onAuthorClick={onAuthorClick} />
            ))
          )}
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6 text-blue-500" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Trending Topics
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full transition-all ${
              !selectedCategory
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton h-96 rounded-2xl" />
            ))}
          </>
        ) : posts.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 text-lg">No posts found</p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post.id} post={post} onPostClick={onPostClick} onAuthorClick={onAuthorClick} />
          ))
        )}
      </div>

      {!loading && posts.length > 0 && (
        <div className="mt-12 text-center">
          <button className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors font-medium">
            Load More
          </button>
        </div>
      )}
    </div>
  );
};
