import React from 'react';
import { Heart, Bookmark, MessageCircle, Eye, Clock } from 'lucide-react';
import { Card } from '../ui/Card';
import { Post } from '../../lib/supabase';

type PostCardProps = {
  post: Post;
  variant?: 'default' | 'featured';
  onPostClick: (postId: string) => void;
  onAuthorClick: (authorId: string) => void;
};

export const PostCard: React.FC<PostCardProps> = ({ post, variant = 'default', onPostClick, onAuthorClick }) => {
  const isFeatured = variant === 'featured';

  return (
    <Card hover className="overflow-hidden group cursor-pointer" onClick={() => onPostClick(post.id)}>
      {post.cover_image_url && (
        <div className={`relative overflow-hidden ${isFeatured ? 'h-72' : 'h-48'}`}>
          <img
            src={post.cover_image_url}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {isFeatured && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full">
                Featured
              </span>
            </div>
          )}
        </div>
      )}

      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm hover:scale-110 transition-transform"
            onClick={(e) => {
              e.stopPropagation();
              if (post.author?.id) onAuthorClick(post.author.id);
            }}
          >
            {post.author?.avatar_url ? (
              <img
                src={post.author.avatar_url}
                alt={post.author.username}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              post.author?.username?.charAt(0).toUpperCase() || 'A'
            )}
          </div>
          <div className="flex-1">
            <p className="font-medium text-gray-900 dark:text-gray-100">
              {post.author?.full_name || post.author?.username}
            </p>
            <p className="text-sm text-gray-500">
              {new Date(post.published_at || post.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>

        <h3 className={`font-bold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2 ${isFeatured ? 'text-2xl' : 'text-xl'}`}>
          {post.title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag.id}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              {post.like_count}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              {post.comment_count}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {post.view_count}
            </span>
          </div>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {post.reading_time} min
          </span>
        </div>
      </div>
    </Card>
  );
};
