import React, { useState, useEffect } from 'react';
import { Compass, Filter } from 'lucide-react';
import { PostCard } from '../components/post/PostCard';
import { Card } from '../components/ui/Card';
import { supabase, Post, Category, Tag } from '../lib/supabase';

type ExplorePageProps = {
  onPostClick: (postId: string) => void;
  onAuthorClick: (authorId: string) => void;
};

export const ExplorePage: React.FC<ExplorePageProps> = ({ onPostClick, onAuthorClick }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [selectedCategory, selectedTag]);

  const loadData = async () => {
    setLoading(true);

    let query = supabase
      .from('posts')
      .select(`
        *,
        author:profiles(*),
        tags(*),
        categories(*)
      `)
      .eq('status', 'published');

    if (selectedCategory) {
      query = query.contains('categories', [{ id: selectedCategory }]);
    }

    query = query.order('view_count', { ascending: false }).limit(20);

    const { data: postsData } = await query;

    if (postsData) {
      setPosts(postsData as Post[]);
    }

    const { data: categoriesData } = await supabase
      .from('categories')
      .select('*')
      .order('post_count', { ascending: false });

    if (categoriesData) {
      setCategories(categoriesData);
    }

    const { data: tagsData } = await supabase
      .from('tags')
      .select('*')
      .order('post_count', { ascending: false })
      .limit(20);

    if (tagsData) {
      setTags(tagsData);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Compass className="w-8 h-8 text-blue-500" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Explore
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Discover content across different topics and interests
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Filter className="w-5 h-5 text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            Categories
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full transition-all ${
              !selectedCategory
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            All Categories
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
              {category.name} ({category.post_count})
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Popular Tags
        </h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => setSelectedTag(selectedTag === tag.id ? null : tag.id)}
              className={`px-3 py-1 rounded-full text-sm transition-all ${
                selectedTag === tag.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {tag.name}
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
            <p className="text-gray-500 text-lg">No posts found in this category</p>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} onPostClick={onPostClick} onAuthorClick={onAuthorClick} />)
        )}
      </div>
    </div>
  );
};
