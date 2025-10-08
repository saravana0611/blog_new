export const AUTHORS = [
  {
    username: 'lena_walker',
    full_name: 'Lena Walker',
    bio: 'Tech journalist and AI enthusiast. Writing about the intersection of technology and humanity. Former engineer turned storyteller.',
    avatar_url: 'https://i.pravatar.cc/150?img=1',
    banner_url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=1920',
    follower_count: 15420,
    following_count: 892,
    badges: ['Top Writer', 'Tech Expert', 'Early Adopter'],
  },
  {
    username: 'marcus_chen',
    full_name: 'Marcus Chen',
    bio: 'Digital nomad and travel photographer. Sharing stories from 60+ countries. Life is an adventure worth documenting.',
    avatar_url: 'https://i.pravatar.cc/150?img=12',
    banner_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920',
    follower_count: 8930,
    following_count: 1240,
    badges: ['Globetrotter', 'Visual Artist'],
  },
  {
    username: 'sophia_rivers',
    full_name: 'Sophia Rivers',
    bio: 'UX designer and product strategist. Crafting delightful experiences for millions. Design thinking advocate and mentor.',
    avatar_url: 'https://i.pravatar.cc/150?img=5',
    banner_url: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1920',
    follower_count: 12680,
    following_count: 456,
    badges: ['Design Master', 'Innovation Leader'],
  },
  {
    username: 'alex_martinez',
    full_name: 'Alex Martinez',
    bio: 'Fitness coach and wellness advocate. Helping people transform their lives through health and mindfulness. Your journey starts today.',
    avatar_url: 'https://i.pravatar.cc/150?img=8',
    banner_url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920',
    follower_count: 19500,
    following_count: 678,
    badges: ['Health Guru', 'Motivational Speaker'],
  },
];

export const CATEGORIES = [
  { name: 'Technology', slug: 'technology', description: 'Latest in tech and innovation', color: '#4F46E5' },
  { name: 'Lifestyle', slug: 'lifestyle', description: 'Living your best life', color: '#EC4899' },
  { name: 'Design', slug: 'design', description: 'Creative inspiration and trends', color: '#F59E0B' },
  { name: 'Travel', slug: 'travel', description: 'Explore the world', color: '#10B981' },
  { name: 'Health', slug: 'health', description: 'Wellness and fitness', color: '#EF4444' },
  { name: 'Finance', slug: 'finance', description: 'Money management tips', color: '#3B82F6' },
  { name: 'Gaming', slug: 'gaming', description: 'Gaming news and reviews', color: '#8B5CF6' },
];

export const TAGS = [
  'AI', 'Machine Learning', 'Web Development', 'React', 'TypeScript',
  'Photography', 'Adventure', 'Minimalism', 'Productivity', 'Remote Work',
  'UX Design', 'UI Patterns', 'Design Systems', 'Figma', 'Creative',
  'Meditation', 'Yoga', 'Nutrition', 'Workout', 'Mental Health',
  'Investment', 'Crypto', 'Stock Market', 'Personal Finance', 'Budgeting',
  'Gaming', 'Esports', 'Reviews', 'Indie Games', 'Strategy',
];

export const POSTS = [
  {
    title: 'The Future of AI-Powered Creativity',
    slug: 'future-ai-powered-creativity',
    excerpt: 'Artificial intelligence is revolutionizing how we create content. From generating art to writing code, AI tools are becoming indispensable collaborators in the creative process.',
    content: `
      <p>Artificial intelligence is no longer just a tool for automation—it's becoming a creative partner. In recent years, we've witnessed an explosion of AI-powered tools that help us write, design, compose music, and even code. But what does this mean for human creativity?</p>

      <h2>The Creative Partnership</h2>
      <p>Rather than replacing human creators, AI is augmenting our abilities. Tools like GPT-4, DALL-E, and Midjourney are enabling people to bring their ideas to life faster than ever before. A designer can now generate dozens of concept variations in minutes. A writer can overcome creative blocks with AI-assisted brainstorming.</p>

      <h2>Democratizing Creativity</h2>
      <p>Perhaps the most exciting aspect is how AI is democratizing creative work. You no longer need years of training to create stunning visuals or compose music. AI tools are lowering the barriers to entry, allowing more people to express themselves creatively.</p>

      <h2>The Human Touch</h2>
      <p>However, the most compelling work still requires human judgment, taste, and emotional intelligence. AI can generate options, but it takes a human to select, refine, and imbue work with meaning and purpose.</p>

      <h2>Looking Ahead</h2>
      <p>As these tools continue to evolve, we'll see even more sophisticated collaboration between humans and AI. The future of creativity isn't human OR machine—it's human AND machine, working together to push the boundaries of what's possible.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1920',
    category: 'Technology',
    tags: ['AI', 'Machine Learning', 'Creativity', 'Future'],
    reading_time: 5,
    author_index: 0,
  },
  {
    title: 'Mastering Remote Work: A Digital Nomad\'s Guide',
    slug: 'mastering-remote-work-digital-nomad',
    excerpt: 'After working from 30+ countries, I\'ve learned what it really takes to thrive as a remote worker. Here are the lessons that made the biggest difference in my journey.',
    content: `
      <p>The digital nomad lifestyle sounds glamorous, but the reality requires discipline, planning, and adaptability. After three years of working remotely from over 30 countries, I've learned valuable lessons about making this lifestyle sustainable.</p>

      <h2>Building Your Foundation</h2>
      <p>Success starts with the right setup. Invest in quality noise-canceling headphones, a portable laptop stand, and reliable backup internet solutions. Your workspace should be comfortable whether you're in a coffee shop in Bali or a co-working space in Berlin.</p>

      <h2>Time Zone Mastery</h2>
      <p>One of the biggest challenges is managing time zones. I use World Clock apps religiously and always confirm meeting times with explicit timezone references. Schedule your deep work during overlap hours with your team.</p>

      <h2>Creating Routine Amid Chaos</h2>
      <p>Without structure, productivity plummets. I maintain consistent morning routines regardless of location: wake up, exercise, and start work at the same time. This anchor keeps me grounded even when everything else changes.</p>

      <h2>Building Community</h2>
      <p>Loneliness is real. Join co-working spaces, attend local meetups, and maintain strong online communities. Some of my best friends are fellow nomads I met in random cities around the world.</p>

      <h2>The Bottom Line</h2>
      <p>Remote work isn't for everyone, but with the right mindset and systems, it can be incredibly rewarding. The freedom to explore while building your career is a privilege—treat it with the respect and preparation it deserves.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920',
    category: 'Lifestyle',
    tags: ['Remote Work', 'Digital Nomad', 'Productivity', 'Travel'],
    reading_time: 6,
    author_index: 1,
  },
  {
    title: 'Design Systems: The Ultimate Guide for 2024',
    slug: 'design-systems-ultimate-guide-2024',
    excerpt: 'Design systems are transforming how teams build products. Learn how to create, maintain, and scale a design system that empowers your entire organization.',
    content: `
      <p>A well-crafted design system is more than a component library—it's a shared language that aligns designers, developers, and stakeholders. In 2024, design systems have become essential for any organization serious about scalable, consistent product development.</p>

      <h2>What Makes a Great Design System?</h2>
      <p>The best design systems balance flexibility with consistency. They provide clear guidelines while allowing creative freedom. Think of it as grammar for your product: it establishes rules while enabling endless expression.</p>

      <h2>Building Blocks</h2>
      <p>Start with foundations: color palettes, typography scales, spacing systems, and animation principles. These atomic elements combine to create components, which then form patterns and templates. Each layer builds on the previous one.</p>

      <h2>Documentation is Everything</h2>
      <p>Your design system is only as good as its documentation. Include usage guidelines, accessibility considerations, code examples, and do's and don'ts. Make it easy for anyone on your team to find answers quickly.</p>

      <h2>Governance and Evolution</h2>
      <p>Establish clear processes for proposing changes and additions. Your design system should evolve with your product, but changes need careful consideration to maintain consistency.</p>

      <h2>Measuring Success</h2>
      <p>Track adoption rates, component usage, and development velocity. The true value of a design system shows in faster shipping times, reduced design debt, and improved product quality.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1920',
    category: 'Design',
    tags: ['Design Systems', 'UX Design', 'UI Patterns', 'Product'],
    reading_time: 7,
    author_index: 2,
  },
  {
    title: 'Hidden Gems of Southeast Asia',
    slug: 'hidden-gems-southeast-asia',
    excerpt: 'Beyond the tourist hotspots lie incredible experiences waiting to be discovered. These lesser-known destinations in Southeast Asia will take your breath away.',
    content: `
      <p>Southeast Asia is known for Bangkok, Bali, and Singapore—but some of the region's most magical places remain relatively undiscovered. After years of exploring this diverse region, here are my favorite hidden gems.</p>

      <h2>Kampot, Cambodia</h2>
      <p>This riverside town moves at a delightfully slow pace. Famous for its pepper farms and stunning sunsets, Kampot offers a glimpse of Cambodia away from the temple crowds. Rent a bicycle, explore the countryside, and enjoy some of the best seafood you'll ever taste.</p>

      <h2>Pai, Thailand</h2>
      <p>Nestled in northern Thailand's mountains, Pai feels like stepping back in time. This bohemian town attracts artists, musicians, and travelers seeking authenticity. The surrounding countryside is dotted with waterfalls, hot springs, and scenic viewpoints.</p>

      <h2>Hoi An, Vietnam</h2>
      <p>While not entirely unknown, Hoi An's ancient town still captures magic that larger Vietnamese cities have lost. The lantern-lit streets, riverside cafes, and incredible tailors make it a must-visit. Come during the full moon for the lantern festival.</p>

      <h2>Flores, Indonesia</h2>
      <p>Most travelers rush through Flores on their way to Komodo National Park, but the island itself deserves attention. From volcanic lakes to traditional villages, Flores offers raw, authentic Indonesian culture and stunning natural beauty.</p>

      <h2>Practical Tips</h2>
      <p>Visit during shoulder seasons (April-May or September-October) for better weather and fewer crowds. Learn basic local phrases—they go a long way. And always, always try the street food.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1920',
    category: 'Travel',
    tags: ['Travel', 'Southeast Asia', 'Adventure', 'Culture'],
    reading_time: 6,
    author_index: 1,
  },
  {
    title: 'The Science of Building Sustainable Habits',
    slug: 'science-building-sustainable-habits',
    excerpt: 'Why do most New Year\'s resolutions fail by February? Understanding the psychology of habit formation is the key to lasting change.',
    content: `
      <p>We've all been there: excited about a new goal, motivated for a few weeks, then slowly falling back into old patterns. The problem isn't willpower—it's understanding how habits actually work.</p>

      <h2>The Habit Loop</h2>
      <p>Every habit consists of three parts: a cue that triggers the behavior, the routine itself, and the reward that reinforces it. Understanding this loop is crucial for building new habits or breaking old ones.</p>

      <h2>Start Ridiculously Small</h2>
      <p>Want to exercise daily? Start with two push-ups. Want to meditate? Begin with two minutes. The goal isn't the activity itself—it's proving to yourself that you're the type of person who shows up consistently.</p>

      <h2>Environment Design</h2>
      <p>Make good habits obvious and easy, bad habits invisible and difficult. Want to read more? Place books everywhere. Want to stop scrolling social media? Delete the apps from your phone.</p>

      <h2>Identity-Based Habits</h2>
      <p>Don't focus on what you want to achieve—focus on who you want to become. Instead of "I want to run a marathon," try "I am a runner." This identity shift makes consistency natural rather than forced.</p>

      <h2>The Compound Effect</h2>
      <p>Small improvements accumulate into remarkable results. Getting 1% better every day means you're 37 times better after a year. Be patient with yourself and trust the process.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=1920',
    category: 'Health',
    tags: ['Habits', 'Productivity', 'Self-improvement', 'Psychology'],
    reading_time: 5,
    author_index: 3,
  },
  {
    title: 'React Server Components: A Deep Dive',
    slug: 'react-server-components-deep-dive',
    excerpt: 'React Server Components are changing how we build web applications. Let\'s explore what they are, why they matter, and how to use them effectively.',
    content: `
      <p>React Server Components represent a fundamental shift in how we think about building React applications. They promise better performance, smaller bundle sizes, and simpler data fetching—but they also come with new mental models to understand.</p>

      <h2>What Are Server Components?</h2>
      <p>Unlike traditional React components that run in the browser, Server Components execute on the server and send rendered output to the client. This means they never ship JavaScript to the browser, dramatically reducing bundle sizes.</p>

      <h2>The Key Benefits</h2>
      <p>Server Components can directly access backend resources like databases and file systems without API routes. They eliminate the waterfall problem of client-side data fetching. And because they don't ship to the client, they can use large dependencies without affecting performance.</p>

      <h2>Client vs Server Components</h2>
      <p>Not everything should be a Server Component. Interactive elements, state management, and browser APIs still require Client Components. The key is understanding which parts of your app benefit from server rendering and which need client-side interactivity.</p>

      <h2>Streaming and Suspense</h2>
      <p>Server Components integrate beautifully with React Suspense, enabling progressive rendering. Users see content as it becomes available rather than waiting for everything to load.</p>

      <h2>Practical Considerations</h2>
      <p>Start by identifying data-heavy components that don't require interactivity. Move them to Server Components and measure the performance improvements. Remember: you can mix Server and Client Components in the same app.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1920',
    category: 'Technology',
    tags: ['React', 'Web Development', 'JavaScript', 'Performance'],
    reading_time: 8,
    author_index: 0,
  },
  {
    title: 'Minimalism: Less Stuff, More Life',
    slug: 'minimalism-less-stuff-more-life',
    excerpt: 'Minimalism isn\'t about deprivation—it\'s about making room for what truly matters. Here\'s what I learned from owning less.',
    content: `
      <p>Two years ago, I owned everything I thought I needed: a house full of furniture, closets overflowing with clothes, and storage units packed with "just in case" items. Today, I live with about 20% of that—and I've never been happier.</p>

      <h2>The Wake-Up Call</h2>
      <p>It started when I had to move across the country. Packing revealed how much I owned but never used. Books I'd never read, clothes I hadn't worn in years, gadgets collecting dust. Each item represented money spent and space occupied for no real benefit.</p>

      <h2>The Process</h2>
      <p>I didn't declutter everything at once. Instead, I started with one category: clothes. The rule was simple: if I hadn't worn it in six months, it went. Then kitchen items. Then books. Each category became easier as I experienced the freedom of owning less.</p>

      <h2>What I Gained</h2>
      <p>Less time cleaning and organizing. Lower stress from visual clutter. More money since I stopped impulse buying. Easier decision-making with fewer options. And surprisingly, a stronger sense of identity—I defined myself by my actions, not my possessions.</p>

      <h2>Beyond Physical Stuff</h2>
      <p>Minimalism extends to digital life too. I unsubscribed from newsletters I never read, unfollowed social media accounts that didn't add value, and deleted apps I used mindlessly. The mental clarity was immediate.</p>

      <h2>Starting Your Journey</h2>
      <p>You don't need to live out of a backpack. Start with one drawer, one shelf, one category. Ask yourself: Does this add value to my life? If not, let it go. The goal isn't to own nothing—it's to own only what serves you.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1920',
    category: 'Lifestyle',
    tags: ['Minimalism', 'Declutter', 'Simple Living', 'Mindfulness'],
    reading_time: 6,
    author_index: 1,
  },
  {
    title: 'Understanding Cryptocurrency in 2024',
    slug: 'understanding-cryptocurrency-2024',
    excerpt: 'Cryptocurrency has evolved far beyond Bitcoin. Here\'s what you need to know about the current state of digital assets and blockchain technology.',
    content: `
      <p>The cryptocurrency landscape has matured significantly since Bitcoin's early days. While speculation still drives headlines, the underlying technology is powering real innovation in finance, gaming, and digital ownership.</p>

      <h2>Beyond Bitcoin</h2>
      <p>Bitcoin remains the largest cryptocurrency, but thousands of projects now exist, each solving different problems. Ethereum enables smart contracts. Stablecoins provide price stability. Layer 2 solutions offer faster, cheaper transactions.</p>

      <h2>Real-World Applications</h2>
      <p>Cryptocurrencies are enabling borderless payments, decentralized finance (DeFi), and true digital ownership through NFTs. In developing countries, they provide access to financial services for the unbanked. For creators, they enable direct monetization without intermediaries.</p>

      <h2>The Risks</h2>
      <p>Cryptocurrency remains highly volatile and speculative. Scams are rampant. Regulatory uncertainty creates challenges. And the environmental impact of some blockchain networks is concerning. Never invest more than you can afford to lose.</p>

      <h2>Getting Started Safely</h2>
      <p>If you're curious, start small. Use reputable exchanges. Enable two-factor authentication. Never share your private keys. And spend time learning before investing significant money.</p>

      <h2>The Future</h2>
      <p>Whether cryptocurrency becomes mainstream or remains a niche technology, blockchain's impact on digital systems is undeniable. The technology is still early, and the full implications are yet to be realized.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=1920',
    category: 'Finance',
    tags: ['Cryptocurrency', 'Blockchain', 'Bitcoin', 'Investment'],
    reading_time: 7,
    author_index: 0,
  },
  {
    title: 'The Art of Food Photography',
    slug: 'art-food-photography',
    excerpt: 'Great food photography is about more than just pointing and shooting. Learn the techniques that make food look absolutely irresistible.',
    content: `
      <p>Food photography is an art that combines technical skill with creative vision. Whether you're documenting meals for social media or building a portfolio, these principles will elevate your food photography.</p>

      <h2>Natural Light is Everything</h2>
      <p>Shoot near windows during golden hour (an hour after sunrise or before sunset). Harsh overhead lighting creates unflattering shadows. Diffuse direct sunlight with sheer curtains for soft, even illumination that makes food glow.</p>

      <h2>Composition Techniques</h2>
      <p>The rule of thirds still applies. Shoot from multiple angles: straight down for flat lays, 45 degrees for depth, or eye-level for burgers and sandwiches. Leave negative space to let the food breathe.</p>

      <h2>Styling Matters</h2>
      <p>Fresh ingredients photograph better than wilted ones. Add garnishes for color pops. Use odd numbers of items (three cookies, not four). And remember: the first bite often looks best, so work quickly once you start plating.</p>

      <h2>Props and Context</h2>
      <p>Simple props tell stories without overwhelming the food. A vintage fork, linen napkin, or rustic cutting board adds character. Match props to the food's style: elegant plating deserves refined props, rustic dishes need weathered textures.</p>

      <h2>Post-Processing</h2>
      <p>Enhance, don't transform. Boost exposure slightly, increase vibrancy, and sharpen details. But keep colors realistic—people should want to eat the food, not wonder what sorcery you used.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920',
    category: 'Lifestyle',
    tags: ['Photography', 'Food', 'Social Media', 'Creative'],
    reading_time: 5,
    author_index: 1,
  },
  {
    title: 'Building Accessible Web Experiences',
    slug: 'building-accessible-web-experiences',
    excerpt: 'Web accessibility isn\'t optional—it\'s essential. Learn how to create inclusive digital experiences that work for everyone.',
    content: `
      <p>Accessibility isn't a feature you add at the end—it's a fundamental aspect of good design. Around 15% of the world's population lives with some form of disability, and accessible design benefits everyone.</p>

      <h2>Understanding Accessibility</h2>
      <p>Web accessibility means people with disabilities can perceive, understand, navigate, and interact with your website. This includes visual, auditory, motor, and cognitive disabilities.</p>

      <h2>The POUR Principles</h2>
      <p>Content must be Perceivable (users can see or hear it), Operable (users can interact with it), Understandable (users can comprehend it), and Robust (it works with assistive technologies).</p>

      <h2>Practical Implementation</h2>
      <p>Use semantic HTML. Every image needs alt text. Ensure sufficient color contrast. Make all functionality available via keyboard. Use ARIA labels appropriately. Test with screen readers.</p>

      <h2>Common Mistakes</h2>
      <p>Low contrast text, missing alt attributes, keyboard traps, auto-playing media, and cryptic link text ("click here") all create barriers. These issues are easy to fix once you know about them.</p>

      <h2>Business Case</h2>
      <p>Beyond the moral imperative, accessibility is good business. It expands your audience, improves SEO, reduces legal risk, and often improves usability for all users. Accessible design is better design.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=1920',
    category: 'Design',
    tags: ['Accessibility', 'Web Development', 'UX Design', 'Inclusive'],
    reading_time: 6,
    author_index: 2,
  },
  {
    title: 'The Rise of Indie Games',
    slug: 'rise-of-indie-games',
    excerpt: 'Independent game developers are creating some of the most innovative and memorable gaming experiences. Here\'s why indie games are thriving.',
    content: `
      <p>While AAA studios pump out annual franchises with massive budgets, indie developers are quietly revolutionizing gaming with creativity, innovation, and heart.</p>

      <h2>Creative Freedom</h2>
      <p>Without corporate oversight, indie developers can take risks. They explore unusual mechanics, tackle difficult themes, and create experiences that don't fit marketing demographics. This freedom produces truly original games.</p>

      <h2>Notable Success Stories</h2>
      <p>Stardew Valley was created by one person and sold millions of copies. Hollow Knight cost $40,000 to develop and became a cultural phenomenon. These successes prove that great games don't require massive budgets.</p>

      <h2>Distribution Revolution</h2>
      <p>Digital platforms like Steam, Epic Games Store, and itch.io democratized game distribution. Indie developers can now reach global audiences without publisher deals or physical distribution networks.</p>

      <h2>Community Connection</h2>
      <p>Indie developers often maintain close relationships with their communities. They respond to feedback, incorporate player suggestions, and share development journeys. This intimacy creates loyal fanbases.</p>

      <h2>The Future</h2>
      <p>As development tools become more accessible and distribution barriers fall, we'll see even more diverse voices in game development. The indie scene isn't just surviving—it's thriving and pushing the entire industry forward.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920',
    category: 'Gaming',
    tags: ['Gaming', 'Indie Games', 'Game Development', 'Creative'],
    reading_time: 6,
    author_index: 0,
  },
  {
    title: 'Meditation for Skeptics',
    slug: 'meditation-for-skeptics',
    excerpt: 'I rolled my eyes at meditation for years. Then I tried it properly. Here\'s what actually works when you strip away the mysticism.',
    content: `
      <p>I was the worst kind of meditation skeptic: the one who tried it once for 30 seconds, got bored, and declared it wasn't for me. If you're similarly skeptical, I get it. But hear me out.</p>

      <h2>What Meditation Actually Is</h2>
      <p>Meditation isn't about stopping thoughts or achieving enlightenment. It's attention training. You practice noticing when your mind wanders and gently redirecting it. That's it. No mysticism required.</p>

      <h2>The Actual Benefits</h2>
      <p>Research shows meditation reduces anxiety, improves focus, and increases emotional regulation. Think of it as going to the gym, but for your attention span. The benefits are real and measurable.</p>

      <h2>Starting Simple</h2>
      <p>Forget 30-minute sessions. Start with two minutes. Sit comfortably, set a timer, and focus on your breath. When your mind wanders (it will, constantly), notice and return to the breath. That's a successful session.</p>

      <h2>Common Obstacles</h2>
      <p>Everyone's mind wanders constantly—that's normal. You're not trying to clear your mind; you're building the skill of noticing distraction. The wandering is the practice, not the problem.</p>

      <h2>Making It Stick</h2>
      <p>Same time, same place, every day. Morning works best for most people. Start laughably small—you can always do more, but starting big leads to burnout. Two minutes daily beats 20 minutes once a week.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1920',
    category: 'Health',
    tags: ['Meditation', 'Mental Health', 'Mindfulness', 'Wellness'],
    reading_time: 5,
    author_index: 3,
  },
  {
    title: 'TypeScript: Beyond the Basics',
    slug: 'typescript-beyond-basics',
    excerpt: 'You know the fundamentals, but TypeScript has powerful advanced features that can make your code more robust and maintainable.',
    content: `
      <p>TypeScript's type system is surprisingly powerful. Beyond basic type annotations, it offers advanced features that can eliminate entire categories of bugs and make refactoring safer.</p>

      <h2>Discriminated Unions</h2>
      <p>Also called tagged unions, these let you create type-safe state machines. Combined with exhaustive checking, they ensure you handle all possible cases and catch errors at compile time.</p>

      <h2>Conditional Types</h2>
      <p>These allow types to transform based on conditions. They're essential for creating flexible, reusable utility types that adapt to their inputs. Think of them as if statements for types.</p>

      <h2>Template Literal Types</h2>
      <p>Introduced in TypeScript 4.1, these let you manipulate string types. You can create precise types for API routes, CSS properties, or any domain-specific string patterns.</p>

      <h2>Utility Types</h2>
      <p>TypeScript includes powerful utility types like Partial, Pick, Omit, and Record. Master these before creating custom types—they solve most common type manipulation needs.</p>

      <h2>Practical Application</h2>
      <p>These features shine in large codebases. They catch bugs during development, improve IDE autocomplete, and make refactoring safer. The upfront learning investment pays massive dividends.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=1920',
    category: 'Technology',
    tags: ['TypeScript', 'JavaScript', 'Programming', 'Web Development'],
    reading_time: 7,
    author_index: 0,
  },
  {
    title: 'The Psychology of Color in Design',
    slug: 'psychology-color-design',
    excerpt: 'Color choices profoundly impact how users perceive and interact with your designs. Understanding color psychology is essential for effective design.',
    content: `
      <p>Color isn't just aesthetic—it's psychological. The colors you choose influence emotions, drive actions, and shape perceptions. Great designers wield color with intention.</p>

      <h2>Cultural Context Matters</h2>
      <p>Color meanings vary across cultures. White signifies purity in Western cultures but mourning in some Eastern traditions. Red means danger in many places but prosperity in China. Always consider your audience.</p>

      <h2>Common Color Psychology</h2>
      <p>Blue builds trust (hence its prevalence in banking and tech). Red creates urgency (perfect for sales). Green suggests growth and health. Yellow sparks optimism but can overwhelm in excess. Purple implies creativity and luxury.</p>

      <h2>Practical Application</h2>
      <p>Use color to establish hierarchy, guide attention, and communicate status. High-contrast colors for calls-to-action. Muted tones for backgrounds. Consistent colors for similar elements across your interface.</p>

      <h2>Accessibility First</h2>
      <p>Never rely solely on color to convey information—some users have color vision deficiencies. Always provide additional indicators like icons, text, or patterns.</p>

      <h2>Testing and Iteration</h2>
      <p>Color preferences are subjective. Test your color choices with real users. A/B test conversion rates with different color schemes. Let data inform your decisions while maintaining brand consistency.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1920',
    category: 'Design',
    tags: ['Color Theory', 'Psychology', 'Design', 'UX'],
    reading_time: 6,
    author_index: 2,
  },
  {
    title: 'High-Intensity Interval Training Explained',
    slug: 'hiit-training-explained',
    excerpt: 'HIIT workouts promise maximum results in minimum time. Here\'s the science behind why they work and how to do them safely.',
    content: `
      <p>High-Intensity Interval Training (HIIT) has exploded in popularity, promising efficient workouts that fit busy schedules. But what makes HIIT effective, and how should you actually do it?</p>

      <h2>The Science</h2>
      <p>HIIT alternates short bursts of intense exercise with recovery periods. This pattern creates an "afterburn effect"—your metabolism stays elevated for hours post-workout. You burn more calories in less time compared to steady-state cardio.</p>

      <h2>Structure and Timing</h2>
      <p>A typical HIIT workout lasts 15-30 minutes. Work intervals range from 20 seconds to 2 minutes at 80-95% maximum effort. Recovery periods should be equal to or longer than work intervals, depending on your fitness level.</p>

      <h2>Benefits Beyond Calories</h2>
      <p>HIIT improves cardiovascular health, increases VO2 max, builds muscle endurance, and enhances insulin sensitivity. It's time-efficient without sacrificing effectiveness.</p>

      <h2>Common Mistakes</h2>
      <p>Going too hard too often leads to burnout or injury. HIIT is taxing—two or three sessions per week is plenty. The rest of your training should be lower intensity. And always warm up properly.</p>

      <h2>Getting Started</h2>
      <p>Begin conservatively. If you're new to exercise, build a fitness base first with moderate activity. Start with shorter work intervals and longer recovery periods. Progress gradually as your fitness improves.</p>
    `,
    cover_image_url: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=1920',
    category: 'Health',
    tags: ['Fitness', 'HIIT', 'Workout', 'Exercise'],
    reading_time: 6,
    author_index: 3,
  },
];

export const COMMENT_NAMES = [
  'Emma Thompson', 'James Wilson', 'Olivia Brown', 'Noah Davis',
  'Ava Martinez', 'Liam Anderson', 'Sophia Taylor', 'Mason Thomas',
  'Isabella Garcia', 'Ethan Rodriguez', 'Mia White', 'Lucas Harris',
];

export const COMMENT_TEXTS = [
  'This is exactly what I needed to read today. Thank you for sharing!',
  'Great insights! I\'ve been thinking about this a lot lately.',
  'Bookmarking this for future reference. Really well explained.',
  'I respectfully disagree with some points, but appreciate the perspective.',
  'Could you elaborate more on this? I\'d love to learn more.',
  'This changed how I think about the topic. Mind blown!',
  'Practical advice that I can actually implement. Rare and valuable.',
  'The examples really helped me understand. Thanks for breaking it down.',
  'I tried this approach and it worked perfectly!',
  'This deserves more attention. Sharing with my network.',
  'As someone who works in this field, I can confirm this is accurate.',
  'Brilliant article! Looking forward to your next post.',
];
