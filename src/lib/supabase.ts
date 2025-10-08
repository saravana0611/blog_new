import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  username: string;
  full_name: string;
  bio: string;
  avatar_url: string;
  banner_url: string;
  follower_count: number;
  following_count: number;
  post_count: number;
  badges: any[];
  theme_preference: 'light' | 'dark' | 'amoled';
  accent_color: string;
  created_at: string;
  updated_at: string;
};

export type Post = {
  id: string;
  author_id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  cover_image_url: string;
  status: 'draft' | 'published' | 'scheduled';
  published_at: string | null;
  view_count: number;
  like_count: number;
  comment_count: number;
  bookmark_count: number;
  reading_time: number;
  created_at: string;
  updated_at: string;
  author?: Profile;
  tags?: Tag[];
  categories?: Category[];
};

export type Tag = {
  id: string;
  name: string;
  slug: string;
  post_count: number;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  post_count: number;
};

export type Comment = {
  id: string;
  post_id: string;
  author_id: string;
  parent_id: string | null;
  content: string;
  like_count: number;
  is_pinned: boolean;
  created_at: string;
  author?: Profile;
  replies?: Comment[];
};
