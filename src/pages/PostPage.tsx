import React, { useState, useEffect } from 'react';
import {
  Heart,
  Bookmark,
  Share2,
  MessageCircle,
  Clock,
  Eye,
  ArrowLeft,
  Volume2,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Post, Comment } from '../lib/supabase';

export const PostPage: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mockPost: Post = {
    id: '1',
    author_id: '1',
    title: 'Building the Future of Web Development with AI',
    slug: 'building-future-web-ai',
    content: `
      <p>Artificial Intelligence is revolutionizing the way we build web applications. From automated code generation to intelligent design systems, AI is becoming an integral part of the modern developer's toolkit.</p>

      <h2>The Rise of AI-Assisted Development</h2>
      <p>In recent years, we've seen an explosion of AI-powered tools that help developers write better code faster. These tools range from code completion assistants to full-fledged code generation platforms.</p>

      <h2>Key Benefits</h2>
      <ul>
        <li>Increased productivity and efficiency</li>
        <li>Better code quality through automated testing</li>
        <li>Faster prototyping and iteration</li>
        <li>Reduced cognitive load on developers</li>
      </ul>

      <h2>The Future is Now</h2>
      <p>As AI continues to evolve, we can expect even more sophisticated tools that understand context, anticipate our needs, and help us build better software. The future of web development is collaborative, with humans and AI working together to create amazing experiences.</p>
    `,
    excerpt: 'Exploring how AI is transforming modern web development',
    cover_image_url: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1920',
    status: 'published',
    published_at: new Date().toISOString(),
    view_count: 1234,
    like_count: 89,
    comment_count: 23,
    bookmark_count: 45,
    reading_time: 8,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    author: {
      id: '1',
      username: 'johndoe',
      full_name: 'John Doe',
      bio: 'Full-stack developer and AI enthusiast',
      avatar_url: '',
      banner_url: '',
      follower_count: 1250,
      following_count: 340,
      post_count: 45,
      badges: [],
      theme_preference: 'light',
      accent_color: '#3b82f6',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  };

  return (
    <div className="min-h-screen">
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600 z-50 transition-all"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        {mockPost.cover_image_url && (
          <div className="relative h-96 rounded-2xl overflow-hidden mb-8">
            <img
              src={mockPost.cover_image_url}
              alt={mockPost.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        )}

        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {mockPost.title}
          </h1>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                {mockPost.author?.username?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100">
                  {mockPost.author?.full_name}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(mockPost.published_at || '').toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>

            <div className="flex-1" />

            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {mockPost.reading_time} min
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {mockPost.view_count}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant={isLiked ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              {mockPost.like_count}
            </Button>
            <Button
              variant={isBookmarked ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setIsBookmarked(!isBookmarked)}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              Save
            </Button>
            <Button variant="secondary" size="sm">
              <Share2 className="w-4 h-4" />
              Share
            </Button>
            <Button variant="secondary" size="sm">
              <Volume2 className="w-4 h-4" />
              Listen
            </Button>
          </div>
        </div>

        <Card className="p-8 mb-8">
          <div
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: mockPost.content }}
          />
        </Card>

        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Comments ({mockPost.comment_count})
          </h3>
          <Card className="p-6">
            <textarea
              placeholder="Share your thoughts..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            <div className="flex justify-end mt-3">
              <Button variant="primary">Post Comment</Button>
            </div>
          </Card>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Recommended for You
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <Card key={i} hover className="p-4">
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-lg bg-gray-200 dark:bg-gray-800 flex-shrink-0" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
                      Another Interesting Article Title
                    </h4>
                    <p className="text-sm text-gray-500 mb-2">5 min read</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
