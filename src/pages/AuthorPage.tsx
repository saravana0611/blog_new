import React, { useState } from 'react';
import { MapPin, Calendar, Link as LinkIcon, Users, FileText, Heart } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PostCard } from '../components/post/PostCard';
import { Profile, Post } from '../lib/supabase';

export const AuthorPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'posts' | 'about' | 'favorites'>('posts');
  const [isFollowing, setIsFollowing] = useState(false);

  const mockAuthor: Profile = {
    id: '1',
    username: 'johndoe',
    full_name: 'John Doe',
    bio: 'Full-stack developer, AI enthusiast, and writer. Building the future of web development one line of code at a time.',
    avatar_url: '',
    banner_url: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1920',
    follower_count: 1250,
    following_count: 340,
    post_count: 45,
    badges: ['Top Writer', 'Early Adopter', 'Code Master'],
    theme_preference: 'light',
    accent_color: '#3b82f6',
    created_at: '2023-01-15T00:00:00Z',
    updated_at: new Date().toISOString(),
  };

  return (
    <div className="min-h-screen">
      <div className="relative h-64 bg-gradient-to-r from-blue-500 to-purple-600">
        {mockAuthor.banner_url && (
          <img
            src={mockAuthor.banner_url}
            alt="Banner"
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <div className="relative -mt-20 mb-8">
          <Card className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-4xl flex-shrink-0 border-4 border-white dark:border-gray-900">
                {mockAuthor.avatar_url ? (
                  <img
                    src={mockAuthor.avatar_url}
                    alt={mockAuthor.username}
                    className="w-full h-full rounded-2xl object-cover"
                  />
                ) : (
                  mockAuthor.username.charAt(0).toUpperCase()
                )}
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                      {mockAuthor.full_name}
                    </h1>
                    <p className="text-gray-500">@{mockAuthor.username}</p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant={isFollowing ? 'secondary' : 'primary'}
                      onClick={() => setIsFollowing(!isFollowing)}
                    >
                      <Users className="w-4 h-4" />
                      {isFollowing ? 'Following' : 'Follow'}
                    </Button>
                    <Button variant="secondary">Message</Button>
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-4">{mockAuthor.bio}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {mockAuthor.badges.map((badge) => (
                    <span
                      key={badge}
                      className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black text-xs font-semibold rounded-full"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-6 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {mockAuthor.follower_count}
                    </span>
                    Followers
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {mockAuthor.following_count}
                    </span>
                    Following
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {mockAuthor.post_count}
                    </span>
                    Posts
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {new Date(mockAuthor.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mb-6">
          <div className="flex gap-4 border-b border-gray-200 dark:border-gray-800">
            {[
              { id: 'posts', label: 'Posts', icon: FileText },
              { id: 'about', label: 'About', icon: Users },
              { id: 'favorites', label: 'Favorites', icon: Heart },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400 font-medium'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pb-12">
          {activeTab === 'posts' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="skeleton h-96 rounded-2xl" />
              ))}
            </div>
          )}

          {activeTab === 'about' && (
            <Card className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                About {mockAuthor.full_name}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {mockAuthor.bio}
              </p>
              <div className="space-y-3 text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-3">
                  <LinkIcon className="w-5 h-5" />
                  <a href="#" className="text-blue-500 hover:underline">
                    johndoe.dev
                  </a>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'favorites' && (
            <Card className="p-6">
              <p className="text-center text-gray-500 py-12">
                No favorite posts yet
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
