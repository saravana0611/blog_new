import { supabase } from './supabase';
import { AUTHORS, CATEGORIES, TAGS, POSTS, COMMENT_NAMES, COMMENT_TEXTS } from './seedData';

const generateSlug = (text: string) => {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
};

const getRandomDate = (monthsAgo: number) => {
  const now = new Date();
  const past = new Date(now.getFullYear(), now.getMonth() - monthsAgo, now.getDate());
  const randomTime = past.getTime() + Math.random() * (now.getTime() - past.getTime());
  return new Date(randomTime).toISOString();
};

const getRandomItems = <T>(array: T[], count: number): T[] => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const seedDatabase = async () => {
  console.log('🌱 Starting database seeding...');

  try {
    console.log('📝 Creating authors...');
    const authorIds: string[] = [];

    for (const author of AUTHORS) {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: `${author.username}@blognext.demo`,
        password: 'Demo123!@#',
      });

      if (authError && !authError.message.includes('already registered')) {
        console.error('Auth error:', authError);
        continue;
      }

      const userId = authData.user?.id || (await supabase
        .from('profiles')
        .select('id')
        .eq('username', author.username)
        .single()).data?.id;

      if (!userId) continue;

      authorIds.push(userId);

      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: userId,
          ...author,
          post_count: 0,
        });

      if (profileError) {
        console.error('Profile error:', profileError);
      }
    }

    console.log(`✅ Created ${authorIds.length} authors`);

    console.log('🏷️ Creating categories...');
    const categoryIds: Record<string, string> = {};

    for (const category of CATEGORIES) {
      const { data, error } = await supabase
        .from('categories')
        .upsert(category)
        .select()
        .single();

      if (error) {
        console.error('Category error:', error);
      } else if (data) {
        categoryIds[category.name] = data.id;
      }
    }

    console.log(`✅ Created ${Object.keys(categoryIds).length} categories`);

    console.log('🔖 Creating tags...');
    const tagIds: Record<string, string> = {};

    for (const tagName of TAGS) {
      const { data, error } = await supabase
        .from('tags')
        .upsert({
          name: tagName,
          slug: generateSlug(tagName),
          post_count: 0,
        })
        .select()
        .single();

      if (error) {
        console.error('Tag error:', error);
      } else if (data) {
        tagIds[tagName] = data.id;
      }
    }

    console.log(`✅ Created ${Object.keys(tagIds).length} tags`);

    console.log('📄 Creating posts...');
    const postIds: string[] = [];

    for (const post of POSTS) {
      const authorId = authorIds[post.author_index] || authorIds[0];
      const publishedDate = getRandomDate(12);
      const views = Math.floor(Math.random() * 10000) + 500;
      const likes = Math.floor(Math.random() * 500) + 50;
      const bookmarks = Math.floor(Math.random() * 200) + 20;

      const { data: postData, error: postError } = await supabase
        .from('posts')
        .insert({
          author_id: authorId,
          title: post.title,
          slug: post.slug,
          content: post.content,
          excerpt: post.excerpt,
          cover_image_url: post.cover_image_url,
          status: 'published',
          published_at: publishedDate,
          view_count: views,
          like_count: likes,
          comment_count: 0,
          bookmark_count: bookmarks,
          reading_time: post.reading_time,
        })
        .select()
        .single();

      if (postError) {
        console.error('Post error:', postError);
        continue;
      }

      if (postData) {
        postIds.push(postData.id);

        const categoryId = categoryIds[post.category];
        if (categoryId) {
          await supabase.from('post_categories').insert({
            post_id: postData.id,
            category_id: categoryId,
          });
        }

        const postTagIds = post.tags
          .map(tagName => tagIds[tagName])
          .filter(Boolean);

        for (const tagId of postTagIds) {
          await supabase.from('post_tags').insert({
            post_id: postData.id,
            tag_id: tagId,
          });
        }
      }
    }

    console.log(`✅ Created ${postIds.length} posts`);

    console.log('💬 Creating comments...');
    let totalComments = 0;

    for (const postId of postIds) {
      const numComments = Math.floor(Math.random() * 6) + 3;

      for (let i = 0; i < numComments; i++) {
        const randomAuthor = authorIds[Math.floor(Math.random() * authorIds.length)];
        const randomText = COMMENT_TEXTS[Math.floor(Math.random() * COMMENT_TEXTS.length)];

        const { data: commentData, error: commentError } = await supabase
          .from('comments')
          .insert({
            post_id: postId,
            author_id: randomAuthor,
            content: randomText,
            like_count: Math.floor(Math.random() * 50),
            created_at: getRandomDate(2),
          })
          .select()
          .single();

        if (commentError) {
          console.error('Comment error:', commentError);
          continue;
        }

        totalComments++;

        if (commentData && Math.random() > 0.5) {
          const numReplies = Math.floor(Math.random() * 3) + 1;

          for (let j = 0; j < numReplies; j++) {
            const replyAuthor = authorIds[Math.floor(Math.random() * authorIds.length)];
            const replyText = COMMENT_TEXTS[Math.floor(Math.random() * COMMENT_TEXTS.length)];

            await supabase.from('comments').insert({
              post_id: postId,
              author_id: replyAuthor,
              parent_id: commentData.id,
              content: replyText,
              like_count: Math.floor(Math.random() * 20),
              created_at: getRandomDate(1),
            });

            totalComments++;
          }
        }
      }

      await supabase
        .from('posts')
        .update({ comment_count: numComments })
        .eq('id', postId);
    }

    console.log(`✅ Created ${totalComments} comments`);

    for (const categoryId of Object.values(categoryIds)) {
      const { count } = await supabase
        .from('post_categories')
        .select('*', { count: 'exact', head: true })
        .eq('category_id', categoryId);

      await supabase
        .from('categories')
        .update({ post_count: count || 0 })
        .eq('id', categoryId);
    }

    for (const tagId of Object.values(tagIds)) {
      const { count } = await supabase
        .from('post_tags')
        .select('*', { count: 'exact', head: true })
        .eq('tag_id', tagId);

      await supabase
        .from('tags')
        .update({ post_count: count || 0 })
        .eq('id', tagId);
    }

    for (const authorId of authorIds) {
      const { count } = await supabase
        .from('posts')
        .select('*', { count: 'exact', head: true })
        .eq('author_id', authorId);

      await supabase
        .from('profiles')
        .update({ post_count: count || 0 })
        .eq('id', authorId);
    }

    console.log('✅ Updated counts');
    console.log('🎉 Database seeding completed successfully!');

    return {
      success: true,
      stats: {
        authors: authorIds.length,
        categories: Object.keys(categoryIds).length,
        tags: Object.keys(tagIds).length,
        posts: postIds.length,
        comments: totalComments,
      },
    };
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    return { success: false, error };
  }
};
