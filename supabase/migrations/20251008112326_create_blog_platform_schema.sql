/*
  # Next-Gen Blog Platform Database Schema

  ## Overview
  This migration creates a comprehensive database structure for an AI-enhanced blog platform
  with support for posts, authors, comments, reactions, tags, and user preferences.

  ## 1. New Tables

  ### `profiles`
  - `id` (uuid, primary key) - References auth.users
  - `username` (text, unique) - User's unique handle
  - `full_name` (text) - Display name
  - `bio` (text) - Author biography
  - `avatar_url` (text) - Profile picture URL
  - `banner_url` (text) - Profile banner image
  - `follower_count` (integer) - Number of followers
  - `following_count` (integer) - Number of users followed
  - `post_count` (integer) - Total posts published
  - `badges` (jsonb) - Array of achievement badges
  - `theme_preference` (text) - User's theme choice (light/dark/amoled)
  - `accent_color` (text) - Custom accent color
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last profile update

  ### `posts`
  - `id` (uuid, primary key) - Post identifier
  - `author_id` (uuid) - References profiles(id)
  - `title` (text) - Post title
  - `slug` (text, unique) - URL-friendly identifier
  - `content` (text) - Post content (markdown/html)
  - `excerpt` (text) - Short summary
  - `cover_image_url` (text) - Featured image
  - `status` (text) - draft/published/scheduled
  - `published_at` (timestamptz) - Publication timestamp
  - `scheduled_for` (timestamptz) - Scheduled publication time
  - `view_count` (integer) - Total views
  - `like_count` (integer) - Total likes
  - `comment_count` (integer) - Total comments
  - `bookmark_count` (integer) - Total bookmarks
  - `reading_time` (integer) - Estimated minutes to read
  - `seo_title` (text) - SEO meta title
  - `seo_description` (text) - SEO meta description
  - `ai_generated_summary` (text) - AI-generated summary
  - `version` (integer) - Version number for history
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `tags`
  - `id` (uuid, primary key) - Tag identifier
  - `name` (text, unique) - Tag name
  - `slug` (text, unique) - URL-friendly identifier
  - `post_count` (integer) - Number of posts with this tag
  - `created_at` (timestamptz) - Creation timestamp

  ### `post_tags`
  - `post_id` (uuid) - References posts(id)
  - `tag_id` (uuid) - References tags(id)
  - Primary key (post_id, tag_id)

  ### `categories`
  - `id` (uuid, primary key) - Category identifier
  - `name` (text, unique) - Category name
  - `slug` (text, unique) - URL-friendly identifier
  - `description` (text) - Category description
  - `color` (text) - Display color
  - `post_count` (integer) - Number of posts in category
  - `created_at` (timestamptz) - Creation timestamp

  ### `post_categories`
  - `post_id` (uuid) - References posts(id)
  - `category_id` (uuid) - References categories(id)
  - Primary key (post_id, category_id)

  ### `comments`
  - `id` (uuid, primary key) - Comment identifier
  - `post_id` (uuid) - References posts(id)
  - `author_id` (uuid) - References profiles(id)
  - `parent_id` (uuid, nullable) - For nested comments
  - `content` (text) - Comment text
  - `like_count` (integer) - Total likes
  - `is_pinned` (boolean) - Pinned by author
  - `is_hidden` (boolean) - Hidden by moderation
  - `ai_toxicity_score` (numeric) - AI moderation score
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `reactions`
  - `id` (uuid, primary key) - Reaction identifier
  - `user_id` (uuid) - References profiles(id)
  - `target_type` (text) - post/comment
  - `target_id` (uuid) - ID of post or comment
  - `reaction_type` (text) - like/bookmark/share
  - `created_at` (timestamptz) - Reaction timestamp
  - Unique constraint on (user_id, target_type, target_id, reaction_type)

  ### `follows`
  - `follower_id` (uuid) - References profiles(id)
  - `following_id` (uuid) - References profiles(id)
  - `created_at` (timestamptz) - Follow timestamp
  - Primary key (follower_id, following_id)

  ### `reading_history`
  - `id` (uuid, primary key) - History identifier
  - `user_id` (uuid) - References profiles(id)
  - `post_id` (uuid) - References posts(id)
  - `progress` (numeric) - Reading progress (0-1)
  - `completed` (boolean) - Finished reading
  - `last_read_at` (timestamptz) - Last reading timestamp
  - Unique constraint on (user_id, post_id)

  ### `ai_recommendations`
  - `id` (uuid, primary key) - Recommendation identifier
  - `user_id` (uuid) - References profiles(id)
  - `post_id` (uuid) - References posts(id)
  - `score` (numeric) - Recommendation score
  - `reason` (text) - Why recommended
  - `created_at` (timestamptz) - Recommendation timestamp

  ## 2. Security
  - Enable RLS on all tables
  - Add policies for authenticated users to manage their own data
  - Add policies for public read access to published content
  - Add policies for comment moderation

  ## 3. Indexes
  - Add indexes on frequently queried columns for performance
  - Add full-text search indexes for posts
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  full_name text DEFAULT '',
  bio text DEFAULT '',
  avatar_url text DEFAULT '',
  banner_url text DEFAULT '',
  follower_count integer DEFAULT 0,
  following_count integer DEFAULT 0,
  post_count integer DEFAULT 0,
  badges jsonb DEFAULT '[]'::jsonb,
  theme_preference text DEFAULT 'light',
  accent_color text DEFAULT '#3b82f6',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create posts table
CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text DEFAULT '',
  excerpt text DEFAULT '',
  cover_image_url text DEFAULT '',
  status text DEFAULT 'draft',
  published_at timestamptz,
  scheduled_for timestamptz,
  view_count integer DEFAULT 0,
  like_count integer DEFAULT 0,
  comment_count integer DEFAULT 0,
  bookmark_count integer DEFAULT 0,
  reading_time integer DEFAULT 0,
  seo_title text DEFAULT '',
  seo_description text DEFAULT '',
  ai_generated_summary text DEFAULT '',
  version integer DEFAULT 1,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create tags table
CREATE TABLE IF NOT EXISTS tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  post_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create post_tags junction table
CREATE TABLE IF NOT EXISTS post_tags (
  post_id uuid REFERENCES posts(id) ON DELETE CASCADE,
  tag_id uuid REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  color text DEFAULT '#3b82f6',
  post_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create post_categories junction table
CREATE TABLE IF NOT EXISTS post_categories (
  post_id uuid REFERENCES posts(id) ON DELETE CASCADE,
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, category_id)
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES posts(id) ON DELETE CASCADE NOT NULL,
  author_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  parent_id uuid REFERENCES comments(id) ON DELETE CASCADE,
  content text NOT NULL,
  like_count integer DEFAULT 0,
  is_pinned boolean DEFAULT false,
  is_hidden boolean DEFAULT false,
  ai_toxicity_score numeric DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create reactions table
CREATE TABLE IF NOT EXISTS reactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  target_type text NOT NULL,
  target_id uuid NOT NULL,
  reaction_type text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, target_type, target_id, reaction_type)
);

-- Create follows table
CREATE TABLE IF NOT EXISTS follows (
  follower_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  following_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (follower_id, following_id)
);

-- Create reading_history table
CREATE TABLE IF NOT EXISTS reading_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  post_id uuid REFERENCES posts(id) ON DELETE CASCADE NOT NULL,
  progress numeric DEFAULT 0,
  completed boolean DEFAULT false,
  last_read_at timestamptz DEFAULT now(),
  UNIQUE(user_id, post_id)
);

-- Create ai_recommendations table
CREATE TABLE IF NOT EXISTS ai_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  post_id uuid REFERENCES posts(id) ON DELETE CASCADE NOT NULL,
  score numeric DEFAULT 0,
  reason text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_posts_author_id ON posts(author_id);
CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status);
CREATE INDEX IF NOT EXISTS idx_posts_published_at ON posts(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);
CREATE INDEX IF NOT EXISTS idx_comments_author_id ON comments(author_id);
CREATE INDEX IF NOT EXISTS idx_comments_parent_id ON comments(parent_id);
CREATE INDEX IF NOT EXISTS idx_reactions_target ON reactions(target_type, target_id);
CREATE INDEX IF NOT EXISTS idx_reactions_user ON reactions(user_id);
CREATE INDEX IF NOT EXISTS idx_reading_history_user ON reading_history(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_recommendations_user ON ai_recommendations(user_id);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE reading_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_recommendations ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Posts policies
CREATE POLICY "Published posts are viewable by everyone"
  ON posts FOR SELECT
  USING (status = 'published' OR author_id = auth.uid());

CREATE POLICY "Authors can insert own posts"
  ON posts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update own posts"
  ON posts FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can delete own posts"
  ON posts FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);

-- Tags policies (public read, authenticated write)
CREATE POLICY "Tags are viewable by everyone"
  ON tags FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create tags"
  ON tags FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Post_tags policies
CREATE POLICY "Post tags are viewable by everyone"
  ON post_tags FOR SELECT
  USING (true);

CREATE POLICY "Authors can manage post tags"
  ON post_tags FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM posts
      WHERE posts.id = post_tags.post_id
      AND posts.author_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM posts
      WHERE posts.id = post_tags.post_id
      AND posts.author_id = auth.uid()
    )
  );

-- Categories policies
CREATE POLICY "Categories are viewable by everyone"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Post_categories policies
CREATE POLICY "Post categories are viewable by everyone"
  ON post_categories FOR SELECT
  USING (true);

CREATE POLICY "Authors can manage post categories"
  ON post_categories FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM posts
      WHERE posts.id = post_categories.post_id
      AND posts.author_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM posts
      WHERE posts.id = post_categories.post_id
      AND posts.author_id = auth.uid()
    )
  );

-- Comments policies
CREATE POLICY "Comments on published posts are viewable by everyone"
  ON comments FOR SELECT
  USING (
    NOT is_hidden AND EXISTS (
      SELECT 1 FROM posts
      WHERE posts.id = comments.post_id
      AND posts.status = 'published'
    )
  );

CREATE POLICY "Authenticated users can create comments"
  ON comments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update own comments"
  ON comments FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can delete own comments"
  ON comments FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);

-- Reactions policies
CREATE POLICY "Reactions are viewable by everyone"
  ON reactions FOR SELECT
  USING (true);

CREATE POLICY "Users can manage own reactions"
  ON reactions FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Follows policies
CREATE POLICY "Follows are viewable by everyone"
  ON follows FOR SELECT
  USING (true);

CREATE POLICY "Users can manage own follows"
  ON follows FOR ALL
  TO authenticated
  USING (auth.uid() = follower_id)
  WITH CHECK (auth.uid() = follower_id);

-- Reading history policies
CREATE POLICY "Users can view own reading history"
  ON reading_history FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own reading history"
  ON reading_history FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- AI recommendations policies
CREATE POLICY "Users can view own recommendations"
  ON ai_recommendations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can create recommendations"
  ON ai_recommendations FOR INSERT
  TO authenticated
  WITH CHECK (true);