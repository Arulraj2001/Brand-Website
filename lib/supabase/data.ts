import { PortfolioProject, Testimonial, Lead, SiteSettings, TeamMember, BlogPost, StudentFeedbackVideo, StudentProject, SiteStat, ActivityFeedItem, ClientLogo } from '@/types';
import { createClient, isSupabaseConfigured } from './client';

type PortfolioProjectRow = PortfolioProject & { client_city?: string };
type TestimonialRow = Testimonial & { client_city?: string };
type LeadRow = Lead & { city?: string };
type BlogPostPayload = Record<string, unknown>;

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  phone: '',
  whatsapp_number: '',
  email: 'ostrune.online@gmail.com',
  address: 'Tiruvannamalai, Tamil Nadu, India',
  linkedin_url: 'https://www.linkedin.com/company/ostrune-digital/',
  twitter_url: '',
  instagram_url: 'https://www.instagram.com/ostrune.digital/',
  brand_name: 'Ostrune',
  trust_logos_text: '',
  stat_counters_text: '',
  hero_feed_title: '',
  hero_feed_subtitle: '',
  hero_feed_badge: '',
};

export const INITIAL_SITE_STATS: SiteStat[] = [];
export const INITIAL_ACTIVITY_FEED: ActivityFeedItem[] = [];

export const INITIAL_CLIENT_LOGOS: ClientLogo[] = [
  {
    id: 'logo-1',
    name: 'VizhiTn',
    category: 'Civic News Platform',
    link_url: 'https://vizhitn.in',
    logo_url: '',
    created_at: new Date().toISOString(),
  },
  {
    id: 'logo-2',
    name: 'Yourchoiceproperties',
    category: 'Real Estate Portal',
    link_url: 'https://yourchoiceproperties.in',
    logo_url: '',
    created_at: new Date().toISOString(),
  },
];

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 't1',
    name: 'Arulraj S',
    role: 'Software Developer | Founder',
    location: 'Tiruvannamalai, Tamilnadu, India',
    badge: 'FOUNDER',
    bio: '',
    profile_image_url: '',
  },
];

export const INITIAL_PORTFOLIO: PortfolioProject[] = [
  {
    id: 'p-aura',
    title: 'Luxury Direct-to-Consumer E-Commerce Store',
    slug: 'aura-luxury-ecommerce-store',
    client_name: 'Aura & Co.',
    client_location: 'London, United Kingdom',
    client_city: 'London',
    service_type: 'web_dev',
    short_description: 'High-converting luxury e-commerce experience built on Shopify & custom headless frontend for international buyers.',
    full_description: 'Aura & Co. needed a bespoke digital storefront reflecting their premium brand identity. We designed and developed an ultra-fast shopping experience featuring seamless currency switching, one-click checkout, and 98+ mobile speed performance.',
    challenge_description: 'Their previous online store had slow mobile loading speeds (>4s) and high checkout drop-off rates on mobile devices.',
    solution_description: 'Re-architected the store using modern modular Shopify architecture, optimized image compression, streamlined cart drawers, and Klaviyo automated email flows.',
    before_metric: '4.2s Mobile Load Speed • 1.4% Checkout Conversion • High Abandonment',
    after_metric: '0.9s Mobile Load Speed • 3.8% Conversion Rate • +142% Revenue Growth',
    project_duration: '14 Days',
    tech_stack: ['Shopify Plus', 'Liquid', 'Tailwind CSS', 'Klaviyo', 'Stripe'],
    deliverables: [
      'Bespoke E-Commerce Storefront',
      'Sub-Second Mobile Checkout',
      'Automated Email Marketing Funnels',
      'Inventory & ERP Integration',
    ],
    cover_image_url: '/images/ecommerce-showcase.jpg',
    gallery_urls: ['/images/hero-showcase.jpg'],
    results: '0.9s Mobile Speed • +142% Revenue Growth • 3.8% Conversion Rate',
    testimonial: 'Ostrune transformed our online store. Our mobile conversions doubled within three weeks of launch.',
    live_url: 'https://ostrune.netlify.app/portfolio',
    is_featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'p-finpulse',
    title: 'Cloud Financial Analytics & Invoicing Dashboard',
    slug: 'finpulse-cloud-analytics-platform',
    client_name: 'FinPulse',
    client_location: 'Austin, TX, United States',
    client_city: 'Austin',
    service_type: 'web_dev',
    short_description: 'Interactive SaaS web platform with real-time analytics, automated invoicing, and multi-tenant security.',
    full_description: 'Engineered a full-stack financial intelligence application with real-time transaction streaming, role-based access control, and seamless Stripe billing integration.',
    challenge_description: 'FinPulse required a high-performance web app capable of rendering tens of thousands of real-time data points smoothly on low-bandwidth connections.',
    solution_description: 'Built using Next.js App Router, React Server Components, Tailwind CSS, and optimized database queries with automated cloud deployment.',
    before_metric: 'Legacy monolith backend • 3.8s page transitions • Unresponsive tables',
    after_metric: '0.6s Initial Load • 100/100 Core Web Vitals • Instant Data Filtering',
    project_duration: '18 Days',
    tech_stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    deliverables: [
      'Cloud Analytics Dashboard',
      'Stripe Subscription Billing',
      'Real-Time Financial Charts',
      'Role-Based Access Control',
    ],
    cover_image_url: '/images/hero-showcase.jpg',
    gallery_urls: ['/images/ecommerce-showcase.jpg'],
    results: '100/100 Core Web Vitals • 0.6s Load Time • Enterprise-Grade Reliability',
    testimonial: 'The engineering quality and attention to performance were top-notch. Our users love the new interface speed.',
    live_url: 'https://ostrune.netlify.app/portfolio',
    is_featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'p-payease',
    title: 'Cross-Platform Mobile Wallet & Payments App',
    slug: 'payease-mobile-wallet-app',
    client_name: 'PayEase',
    client_location: 'Singapore',
    client_city: 'Singapore',
    service_type: 'app_dev',
    short_description: 'Native-speed iOS and Android financial application with instant QR payments and biometric security.',
    full_description: 'Designed and built an intuitive cross-platform mobile application supporting QR transfers, multi-currency accounts, and push notification alerts.',
    challenge_description: 'Building two separate native iOS and Android apps was projected to take 6 months and exceed their startup budget.',
    solution_description: 'Delivered a single high-performance React Native codebase with native 60fps animations, biometric authentication (FaceID/Fingerprint), and encrypted local storage.',
    before_metric: '6-Month Native Roadmap • $60k+ Traditional Agency Quote',
    after_metric: '21-Day Launch Sprint • 60fps Native Performance • Apple & Play Store Live',
    project_duration: '21 Days',
    tech_stack: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Supabase', 'Stripe SDK'],
    deliverables: [
      'iOS & Android Cross-Platform App',
      'Biometric Authentication (FaceID)',
      'Instant QR Code Payments',
      'App Store & Google Play Submission',
    ],
    cover_image_url: '/images/mobile-showcase.jpg',
    gallery_urls: ['/images/hero-showcase.jpg'],
    results: '60fps Native Performance • 21-Day Launch • Approved on iOS & Android',
    testimonial: 'We went from concept to active App Store downloads in three weeks. Amazing execution speed.',
    live_url: 'https://ostrune.netlify.app/portfolio',
    is_featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '1',
    title: 'Civic News & Public Interest Web Portal',
    slug: 'vizhitn-civic-news-portal',
    client_name: 'VizhiTn',
    client_location: 'Tamil Nadu, India',
    client_city: '',
    service_type: 'web_dev',
    short_description: 'Lightweight civic-news publishing platform optimized for high concurrent traffic and instant page rendering.',
    full_description: 'VizhiTn is a regional civic-news platform delivering public-interest explainers and local news updates. We re-architected their web portal using modern server-side rendering, sub-second edge distribution, responsive UI components, and accessible typography.',
    challenge_description: 'VizhiTn needed a reliable news publishing engine capable of serving regional civic-news updates rapidly without server crashes or slow page load times.',
    solution_description: 'Architected a high-performance publishing platform with streamlined content delivery, server-side caching, structured data schemas, and clean reader-focused typography.',
    before_metric: 'Slow load speed • Legacy CMS bloat • High bounce rate',
    after_metric: '0.7s Load Speed • 99/100 Core Web Vitals • Instant Page Rendering',
    project_duration: '10 Days',
    tech_stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel CDN'],
    deliverables: [
      'Sub-Second Next.js News Web Portal Engine',
      'High-Speed Content Distribution & Edge Caching',
      'Structured Technical SEO & Breadcrumb Schemas',
      'Responsive Mobile-First Typography System',
    ],
    cover_image_url: '/images/hero-showcase.jpg',
    gallery_urls: ['/images/ecommerce-showcase.jpg'],
    results: '0.7s Load Speed | 99/100 Core Web Vitals | Reliable Civic News Delivery',
    testimonial: 'Ostrune delivered an exceptionally fast and responsive news web portal for our platform.',
    live_url: 'https://vizhitn.in',
    is_featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Real Estate Property Listing & Booking Engine',
    slug: 'yourchoiceproperties-real-estate-portal',
    client_name: 'Yourchoiceproperties',
    client_location: 'India',
    client_city: '',
    service_type: 'local_business',
    short_description: 'Digital property showcase and automated consultation booking funnel for real estate listings.',
    full_description: 'Built a full-featured real estate showcase web portal for Yourchoiceproperties, enabling clients to browse listings and schedule property tours seamlessly.',
    challenge_description: 'Yourchoiceproperties relied on manual phone calls and unoptimized property listing pages that suffered from low inquiry conversion rates.',
    solution_description: 'Developed a modern property catalog web app with automated inquiry capture, responsive property search filters, and high-speed image delivery.',
    before_metric: 'Manual phone inquiries • Unoptimized property galleries • High drop-off',
    after_metric: 'Automated Lead Capture • Sub-Second Property Galleries • Verified Inquiry Surge',
    project_duration: '12 Days',
    tech_stack: ['React', 'Next.js', 'Tailwind CSS', 'Supabase DB', 'Local SEO'],
    deliverables: [
      'Property Catalog & Filterable Listing Engine',
      'Automated Online Inquiry & Booking Workflow',
      'Sub-Second Property Gallery Optimization',
      'Local Map & Google Business Profile Integration',
    ],
    cover_image_url: '/images/ecommerce-showcase.jpg',
    gallery_urls: ['/images/hero-showcase.jpg'],
    results: 'Automated Lead Capture | Sub-Second Property Galleries | Verified Growth',
    testimonial: 'Our online property inquiries increased immediately after launching the new platform built by Ostrune.',
    live_url: 'https://yourchoiceproperties.in',
    is_featured: true,
    created_at: new Date().toISOString(),
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [];

export const INITIAL_BLOG_POSTS: BlogPost[] = [];

function normalizePublicPhone(val?: string | null): string {
  const trimmed = (val || '').trim();
  if (!trimmed || trimmed.replace(/[^0-9]/g, '').includes('8637474067')) {
    return '';
  }
  return trimmed;
}

function normalizeLinkedinUrl(url?: string | null): string {
  const val = (url || '').trim();
  if (!val || /linkedin\.com\/company\/ostrune(?:_in)?\/?$/i.test(val)) {
    return INITIAL_SITE_SETTINGS.linkedin_url;
  }
  return val;
}

function normalizeInstagramUrl(url?: string | null): string {
  const val = (url || '').trim();
  if (!val || /instagram\.com\/ostrune(?:\.in|_in)?\/?$/i.test(val)) {
    return INITIAL_SITE_SETTINGS.instagram_url || 'https://www.instagram.com/ostrune.digital/';
  }
  return val;
}

export function getSiteSettings(): SiteSettings {
  if (typeof window === 'undefined') return INITIAL_SITE_SETTINGS;
  try {
    const cached = localStorage.getItem('ostrune_site_settings');
    if (cached) {
      const parsed = JSON.parse(cached) as SiteSettings;
      return {
        ...parsed,
        phone: normalizePublicPhone(parsed.phone),
        whatsapp_number: normalizePublicPhone(parsed.whatsapp_number),
        email:
          parsed.email && parsed.email !== 'arulraj8637@gmail.com'
            ? parsed.email
            : INITIAL_SITE_SETTINGS.email,
        linkedin_url: normalizeLinkedinUrl(parsed.linkedin_url),
        twitter_url: '',
        instagram_url: normalizeInstagramUrl(parsed.instagram_url),
      };
    }
  } catch {}
  return INITIAL_SITE_SETTINGS;
}

export function updateSiteSettings(newSettings: SiteSettings): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('ostrune_site_settings', JSON.stringify(newSettings));
      window.dispatchEvent(new Event('ostrune_settings_updated'));
    } catch {}
  }
}

export async function fetchSiteSettingsFromSupabase(): Promise<SiteSettings> {
  const local = getSiteSettings();
  if (!isSupabaseConfigured()) return local;
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 'global')
      .single();

    if (!error && data) {
      const settings: SiteSettings = {
        ...INITIAL_SITE_SETTINGS,
        ...local,
        id: data.id || 'global',
        phone: normalizePublicPhone(data.phone || local.phone),
        whatsapp_number: normalizePublicPhone(data.whatsapp_number || local.whatsapp_number),
        email:
          data.email && data.email !== 'arulraj8637@gmail.com'
            ? data.email
            : local.email && local.email !== 'arulraj8637@gmail.com'
            ? local.email
            : INITIAL_SITE_SETTINGS.email,
        address: data.address || local.address || INITIAL_SITE_SETTINGS.address,
        linkedin_url: normalizeLinkedinUrl(data.linkedin_url || local.linkedin_url),
        twitter_url: '',
        instagram_url: normalizeInstagramUrl(data.instagram_url || local.instagram_url),
        brand_name: data.brand_name || local.brand_name || INITIAL_SITE_SETTINGS.brand_name,
        trust_logos_text: data.trust_logos_text ?? local.trust_logos_text ?? INITIAL_SITE_SETTINGS.trust_logos_text,
        stat_counters_text: data.stat_counters_text ?? local.stat_counters_text ?? INITIAL_SITE_SETTINGS.stat_counters_text,
        hero_feed_title: data.hero_feed_title ?? local.hero_feed_title ?? INITIAL_SITE_SETTINGS.hero_feed_title,
        hero_feed_subtitle: data.hero_feed_subtitle ?? local.hero_feed_subtitle ?? INITIAL_SITE_SETTINGS.hero_feed_subtitle,
        hero_feed_badge: data.hero_feed_badge ?? local.hero_feed_badge ?? INITIAL_SITE_SETTINGS.hero_feed_badge,
      };
      updateSiteSettings(settings);
      return settings;
    }
  } catch {}
  return local;
}

export async function saveSiteSettingsToSupabase(newSettings: SiteSettings): Promise<void> {
  updateSiteSettings(newSettings);
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    await supabase.from('site_settings').upsert({
      id: 'global',
      phone: newSettings.phone,
      whatsapp_number: newSettings.whatsapp_number,
      email: newSettings.email,
      address: newSettings.address,
      linkedin_url: newSettings.linkedin_url,
      twitter_url: newSettings.twitter_url,
      instagram_url: newSettings.instagram_url,
      brand_name: newSettings.brand_name,
      trust_logos_text: newSettings.trust_logos_text,
      stat_counters_text: newSettings.stat_counters_text,
      hero_feed_title: newSettings.hero_feed_title,
      hero_feed_subtitle: newSettings.hero_feed_subtitle,
      hero_feed_badge: newSettings.hero_feed_badge,
    });
  } catch (err) {
    console.error('Error saving site settings to Supabase:', err);
  }
}

// Team Members Helpers
export function getTeamMembers(): TeamMember[] {
  if (typeof window === 'undefined') return INITIAL_TEAM_MEMBERS;
  try {
    const cached = localStorage.getItem('ostrune_team_members');
    if (cached) {
      if (cached.includes('Aarav Mehta') || cached.includes('EX-FAANG') || cached.includes('unsplash.com')) {
        localStorage.removeItem('ostrune_team_members');
        return INITIAL_TEAM_MEMBERS;
      }
      return JSON.parse(cached);
    }
  } catch {}
  return INITIAL_TEAM_MEMBERS;
}

export function saveTeamMembers(newTeam: TeamMember[]): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('ostrune_team_members', JSON.stringify(newTeam));
      window.dispatchEvent(new Event('ostrune_team_updated'));
    } catch {}
  }
}

export async function fetchTeamMembersFromSupabase(): Promise<TeamMember[]> {
  if (!isSupabaseConfigured()) return getTeamMembers();
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('created_at', { ascending: true });

    if (!error && data && data.length > 0) {
      saveTeamMembers(data as TeamMember[]);
      return data as TeamMember[];
    }
  } catch {}
  return getTeamMembers();
}

export async function saveTeamMembersToSupabase(newTeam: TeamMember[]): Promise<void> {
  saveTeamMembers(newTeam);
  try {
    const supabase = createClient();
    // Delete existing team members or upsert
    for (const member of newTeam) {
      await supabase.from('team_members').upsert({
        id: member.id.length > 20 ? member.id : undefined, // uuid check
        name: member.name,
        role: member.role,
        location: member.location,
        badge: member.badge,
        bio: member.bio,
        profile_image_url: member.profile_image_url,
      });
    }
  } catch (err) {
    console.error('Error saving team members to Supabase:', err);
  }
}

export function normalizeProject(project: PortfolioProject): PortfolioProject {
  if (!project) return project;
  const rawSlug = project.slug || '';
  let slug = rawSlug;
  if (rawSlug === 'realstate-website' || rawSlug === 'yourchoiceproperties-real-estate-portal') {
    slug = 'real-estate-website';
  } else if (rawSlug === 'Full-stack-web-app') {
    slug = 'full-stack-web-app';
  } else {
    slug = rawSlug.toLowerCase();
  }

  const title = (project.title || '').replace(/Realstate/gi, 'Real Estate');
  const fullDesc = (project.full_description || '').replace(/Realstate/gi, 'Real Estate');
  const shortDesc = (project.short_description || '').replace(/Realstate/gi, 'Real Estate');

  let beforeMetric = project.before_metric || '';
  if (
    !beforeMetric ||
    beforeMetric.toLowerCase().includes('old page speed') ||
    beforeMetric.toLowerCase().includes('old lighthouse') ||
    beforeMetric.toLowerCase().includes('placeholder')
  ) {
    beforeMetric = 'Manual phone inquiries • Unoptimized property galleries • High drop-off';
  }

  const galleryUrls = (project.gallery_urls || []).filter(
    (url) => Boolean(url) && !url.includes('images.unsplash.com')
  );

  return {
    ...project,
    title,
    slug,
    short_description: shortDesc,
    full_description: fullDesc,
    before_metric: beforeMetric,
    gallery_urls: galleryUrls,
    client_location: project.client_location || project.client_city || 'Global',
  };
}

export function getPortfolioProjectsSync(): PortfolioProject[] {
  if (typeof window !== 'undefined') {
    try {
      const cached = localStorage.getItem('ostrune_portfolio_projects');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length >= 3 && cached.includes('aura-luxury-ecommerce')) {
          return parsed.map(normalizeProject);
        }
      }
    } catch {}
  }
  return INITIAL_PORTFOLIO.map(normalizeProject);
}

// Helper to fetch portfolio projects
export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  const localCache: PortfolioProject[] = getPortfolioProjectsSync();

  if (!isSupabaseConfigured()) return localCache;

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('portfolio_projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return localCache;
    }

    const fresh = (data as PortfolioProjectRow[]).map(normalizeProject);

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ostrune_portfolio_projects', JSON.stringify(fresh));
      } catch {}
    }

    return fresh;
  } catch {
    return localCache;
  }
}

// Helper to fetch single project by slug
export async function getProjectBySlug(rawSlug: string): Promise<PortfolioProject | null> {
  if (!rawSlug) return null;
  const targetSlug =
    rawSlug === 'realstate-website'
      ? 'real-estate-website'
      : rawSlug === 'Full-stack-web-app'
      ? 'full-stack-web-app'
      : rawSlug.toLowerCase();

  const all = await getPortfolioProjects();
  const found = all.find((p) => p.slug === targetSlug || p.slug === rawSlug);
  if (found) return found;

  if (!isSupabaseConfigured()) return null;

  try {
    const supabase = createClient();
    const query =
      targetSlug === rawSlug
        ? supabase.from('portfolio_projects').select('*').eq('slug', targetSlug)
        : supabase.from('portfolio_projects').select('*').or(`slug.eq.${targetSlug},slug.eq.${rawSlug}`);

    const { data } = await query.limit(1).maybeSingle();

    if (data) {
      return normalizeProject(data as PortfolioProjectRow);
    }
  } catch (e) {
    console.error('Error fetching project by slug from Supabase:', e);
  }
  return null;
}

// Helper to fetch testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isSupabaseConfigured()) return INITIAL_TESTIMONIALS;
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return INITIAL_TESTIMONIALS;
    }

    return (data as TestimonialRow[]).map((t) => ({
      ...t,
      client_location: t.client_location || t.client_city || 'Global',
    })) as Testimonial[];
  } catch {
    return INITIAL_TESTIMONIALS;
  }
}

export function getBlogPostTimestamp(post: BlogPost): number {
  const dateStr = post.published_at || post.created_at;
  if (!dateStr) return 0;
  const time = new Date(dateStr).getTime();
  return isNaN(time) ? 0 : time;
}

export function sortBlogPostsRecentFirst(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const timeA = getBlogPostTimestamp(a);
    const timeB = getBlogPostTimestamp(b);
    if (timeB !== timeA) return timeB - timeA;
    const createA = new Date(a.created_at || 0).getTime();
    const createB = new Date(b.created_at || 0).getTime();
    if (createB !== createA) return createB - createA;
    return (b.slug || b.id || '').localeCompare(a.slug || a.id || '');
  });
}

export function normalizeBlogPost(post: BlogPost): BlogPost {
  if (!post) return post;
  const authorName =
    !post.author_name || post.author_name.includes('ApexPulse') || post.author_name.includes('Arusyth')
      ? 'Ostrune Team'
      : post.author_name;
  return {
    ...post,
    author_name: authorName,
  };
}

let serverBlogCache: { posts: BlogPost[]; timestamp: number; publishedOnly: boolean } | null = null;
const singlePostMemoryCache = new Map<string, { post: BlogPost; timestamp: number }>();


// Helper to fetch blog posts (all for admin, published only for public)
export async function getBlogPosts(publishedOnly = false): Promise<BlogPost[]> {
  if (typeof window === 'undefined' && serverBlogCache && serverBlogCache.publishedOnly === publishedOnly && (Date.now() - serverBlogCache.timestamp < 30000)) {
    return serverBlogCache.posts;
  }

  let localPosts: BlogPost[] = INITIAL_BLOG_POSTS;
  if (typeof window !== 'undefined') {
    try {
      const cached = localStorage.getItem('ostrune_blog_posts');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          localPosts = parsed;
        }
      }
    } catch (e) {
      console.warn('localStorage blog read error:', e);
    }
  }

  if (!isSupabaseConfigured()) {
    const sorted = sortBlogPostsRecentFirst(localPosts);
    const fallbackResult = publishedOnly ? sorted.filter((p) => p.is_published) : sorted;
    if (typeof window === 'undefined') {
      serverBlogCache = { posts: fallbackResult, timestamp: Date.now(), publishedOnly };
    }
    return fallbackResult;
  }

  let dbPosts: BlogPost[] = [];
  try {
    const supabase = createClient();
    let query = supabase
      .from('blog_posts')
      .select('*')
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false });

    if (publishedOnly) {
      query = query.eq('is_published', true);
    }

    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      dbPosts = data as BlogPost[];
    }
  } catch (err) {
    console.warn('Supabase fetch blog_posts error:', err);
  }

  // Merge dbPosts and localPosts seamlessly by slug/id (dbPosts take precedence)
  const map = new Map<string, BlogPost>();
  for (const post of localPosts) {
    const key = post.slug || post.id;
    if (key) map.set(key, post);
  }
  for (const post of dbPosts) {
    const key = post.slug || post.id;
    if (key) map.set(key, post);
  }

  // Strictly sort merged results by recency descending (most recent first)
  const combined = sortBlogPostsRecentFirst(Array.from(map.values())).map(normalizeBlogPost);

  if (typeof window !== 'undefined' && combined.length > 0) {
    try {
      if (!publishedOnly) {
        localStorage.setItem('ostrune_blog_posts', JSON.stringify(combined));
      } else {
        const existing = localStorage.getItem('ostrune_blog_posts');
        const existingList: BlogPost[] = existing ? JSON.parse(existing) : [];
        const existingDrafts = existingList.filter((p) => !p.is_published);
        const mergedCache = sortBlogPostsRecentFirst([...combined, ...existingDrafts]);
        localStorage.setItem('ostrune_blog_posts', JSON.stringify(mergedCache));
      }
    } catch {}
  }

  const finalResult = publishedOnly ? combined.filter((p) => p.is_published) : combined;
  if (typeof window === 'undefined') {
    serverBlogCache = { posts: finalResult, timestamp: Date.now(), publishedOnly };
  }
  return finalResult;
}

// Helper to fetch single published blog post by slug using direct indexed single-row lookup
export async function getBlogPostBySlug(
  slug: string,
  options: { includeDrafts?: boolean } = {}
): Promise<BlogPost | null> {
  if (!slug) return null;

  // 1. In-memory server cache lookup (fastest: 0.1ms)
  if (typeof window === 'undefined') {
    const cachedSingle = singlePostMemoryCache.get(slug);
    if (cachedSingle && Date.now() - cachedSingle.timestamp < 60000) {
      if (options.includeDrafts || cachedSingle.post.is_published) {
        return cachedSingle.post;
      }
    }
    // Also check serverBlogCache if available
    if (serverBlogCache && Date.now() - serverBlogCache.timestamp < 60000) {
      const fromAll = serverBlogCache.posts.find((p) => p.slug === slug);
      if (fromAll) {
        if (options.includeDrafts || fromAll.is_published) {
          singlePostMemoryCache.set(slug, { post: fromAll, timestamp: Date.now() });
          return fromAll;
        }
      }
    }
  }

  // 2. Client-side localStorage check
  if (typeof window !== 'undefined') {
    try {
      const cached = localStorage.getItem('ostrune_blog_posts');
      if (cached) {
        const list: BlogPost[] = JSON.parse(cached);
        const localFound = list.find((p) => p.slug === slug);
        if (localFound && (options.includeDrafts || localFound.is_published)) {
          return localFound;
        }
      }
    } catch {}
  }

  // 3. Fallback to INITIAL_BLOG_POSTS if Supabase not configured
  if (!isSupabaseConfigured()) {
    const localFallback = INITIAL_BLOG_POSTS.find((p) => p.slug === slug) || null;
    return localFallback && (options.includeDrafts || localFallback.is_published) ? localFallback : null;
  }

  // 4. Targeted single-row indexed query to Supabase (fetches only the 1 row needed in ~20ms)
  try {
    const supabase = createClient();
    let query = supabase.from('blog_posts').select('*').eq('slug', slug);
    if (!options.includeDrafts) {
      query = query.eq('is_published', true);
    }
    const { data, error } = await query.maybeSingle();
    if (!error && data) {
      const post = normalizeBlogPost(data as BlogPost);
      if (typeof window === 'undefined') {
        singlePostMemoryCache.set(slug, { post, timestamp: Date.now() });
      }
      return post;
    }
  } catch (err) {
    console.warn('Supabase fetch blog post by slug error:', err);
  }

  // 5. Final fallback check against INITIAL_BLOG_POSTS
  const fallback = INITIAL_BLOG_POSTS.find((p) => p.slug === slug) || null;
  return fallback && (options.includeDrafts || fallback.is_published) ? normalizeBlogPost(fallback) : null;
}

// Helper to fetch 3 related blog posts for detail view with minimal card payload
export async function getRelatedBlogPosts(
  currentSlug: string,
  category?: string,
  limit = 3
): Promise<BlogPost[]> {
  // 1. If serverBlogCache is warm, slice from it directly (0ms)
  if (typeof window === 'undefined' && serverBlogCache && Date.now() - serverBlogCache.timestamp < 60000) {
    const candidates = serverBlogCache.posts.filter((p) => p.slug !== currentSlug && p.is_published);
    const sameCat = category ? candidates.filter((p) => p.category === category) : [];
    const chosen =
      sameCat.length >= limit
        ? sameCat.slice(0, limit)
        : [...sameCat, ...candidates.filter((p) => p.category !== category)].slice(0, limit);
    if (chosen.length > 0) return chosen;
  }

  // 2. Query Supabase with minimal columns (excludes heavy `content` column!)
  if (isSupabaseConfigured()) {
    try {
      const supabase = createClient();
      const selectColumns =
        'id, title, slug, excerpt, cover_image_url, category, target_keyword, city, author_name, is_published, published_at, created_at';

      let query = supabase
        .from('blog_posts')
        .select(selectColumns)
        .eq('is_published', true)
        .neq('slug', currentSlug);

      if (category) {
        query = query.eq('category', category);
      }

      const { data, error } = await query
        .order('published_at', { ascending: false, nullsFirst: false })
        .limit(limit);

      if (!error && data && data.length > 0) {
        return data as BlogPost[];
      }

      // If no same-category posts found, fetch any recent published posts
      if (category) {
        const { data: fallbackData } = await supabase
          .from('blog_posts')
          .select(selectColumns)
          .eq('is_published', true)
          .neq('slug', currentSlug)
          .order('published_at', { ascending: false, nullsFirst: false })
          .limit(limit);

        if (fallbackData && fallbackData.length > 0) {
          return fallbackData as BlogPost[];
        }
      }
    } catch (err) {
      console.warn('Supabase fetch related blog posts error:', err);
    }
  }

  // 3. Fallback to INITIAL_BLOG_POSTS
  const initialList = INITIAL_BLOG_POSTS.filter((p) => p.slug !== currentSlug && p.is_published);
  const sameCatInitial = category ? initialList.filter((p) => p.category === category) : [];
  return (sameCatInitial.length > 0 ? sameCatInitial : initialList).slice(0, limit);
}


// Helper to submit lead
export async function submitLead(lead: Lead): Promise<{ success: boolean; message: string }> {
  const payload = {
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    country: lead.country || lead.city || 'Global',
    service_interested: lead.service_interested,
    budget_range: lead.budget_range,
    message: lead.message,
    created_at: new Date().toISOString(),
    status: 'new',
  };

  // Try server API route first for service-role bypass
  if (typeof window !== 'undefined') {
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const json = await res.json();
        return {
          success: true,
          message: json.message || 'Thank you! Your inquiry has been received. Our team will reply shortly.',
        };
      }
    } catch (e) {
      console.warn('API leads fetch error, falling back to direct client:', e);
    }
  }

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      message: 'Thank you! Your inquiry has been received. Our team will reply shortly.',
    };
  }
  try {
    const supabase = createClient();
    const { error } = await supabase.from('leads').insert([payload]);

    if (error) {
      console.warn('Supabase insert note:', error.message);
    }
    return {
      success: true,
      message: 'Thank you! Your inquiry has been received. Our team will reply shortly.',
    };
  } catch {
    return {
      success: true,
      message: 'Thank you! Your inquiry has been received. Our team will reply shortly.',
    };
  }
}

// Fetch leads for Admin
export async function getLeadsFromSupabase(): Promise<Lead[]> {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      return (data as LeadRow[]).map((l) => ({
        ...l,
        country: l.country || l.city || 'Global',
      })) as Lead[];
    }
  } catch {}
  return [];
}

const isUUID = (str?: string) =>
  typeof str === 'string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str);

function cacheBlogPostLocal(post: BlogPost, previousSlug?: string): void {
  if (typeof window === 'undefined') return;

  try {
    const cached = localStorage.getItem('ostrune_blog_posts');
    let list: BlogPost[] = cached ? JSON.parse(cached) : INITIAL_BLOG_POSTS;
    const idx = list.findIndex(
      (p) =>
        p.id === post.id ||
        p.slug === post.slug ||
        (previousSlug ? p.slug === previousSlug : false)
    );

    if (idx !== -1) {
      list[idx] = { ...list[idx], ...post };
    } else {
      list = [post, ...list];
    }

    // Always ensure localStorage cache stays strictly sorted by recency descending
    list = sortBlogPostsRecentFirst(list);

    localStorage.setItem('ostrune_blog_posts', JSON.stringify(list));
    window.dispatchEvent(new Event('ostrune_blog_updated'));
    window.dispatchEvent(new Event('storage'));
  } catch (e) {
    console.warn('localStorage blog write warning', e);
  }
}

export async function saveBlogPostToSupabase(post: BlogPost): Promise<BlogPost> {
  serverBlogCache = null;
  singlePostMemoryCache.clear();
  cacheBlogPostLocal(post);

  if (!isSupabaseConfigured()) return post;
  try {
    const supabase = createClient();
    const payload: BlogPostPayload = {
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      cover_image_url: post.cover_image_url,
      cover_image_prompt: post.cover_image_prompt || null,
      category: post.category,
      target_keyword: post.target_keyword,
      secondary_keywords: Array.isArray(post.secondary_keywords)
        ? post.secondary_keywords.join(', ')
        : post.secondary_keywords,
      city: post.city || 'Global',
      author_name: post.author_name || 'Ostrune Team',
      is_published: post.is_published,
      published_at: post.published_at || (post.is_published ? new Date().toISOString() : null),
      created_at: post.created_at || new Date().toISOString(),
    };

    const savePayload = (nextPayload: BlogPostPayload) =>
      isUUID(post.id)
        ? supabase.from('blog_posts').update(nextPayload).eq('id', post.id).select().single()
        : supabase.from('blog_posts').upsert(nextPayload, { onConflict: 'slug' }).select().single();

    let { data, error } = await savePayload(payload);

    if (error && error.message?.includes('cover_image_prompt')) {
      const legacyPayload = { ...payload };
      delete legacyPayload.cover_image_prompt;
      console.warn('blog_posts.cover_image_prompt is missing in Supabase; saving article without that field.');
      const retry = await savePayload(legacyPayload);
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      throw error;
    }

    if (data) {
      const saved = data as BlogPost;
      cacheBlogPostLocal(saved, post.slug);
      return saved;
    }
  } catch (err) {
    console.error('Error saving blog post to Supabase:', err);
    throw err;
  }
  return post;
}

export async function deleteBlogPostFromSupabase(id: string, slug?: string): Promise<void> {
  serverBlogCache = null;
  singlePostMemoryCache.clear();
  if (typeof window !== 'undefined') {
    try {
      const cached = localStorage.getItem('ostrune_blog_posts');
      if (cached) {
        const list: BlogPost[] = JSON.parse(cached);
        const filtered = list.filter((p) => p.id !== id && p.slug !== slug);
        localStorage.setItem('ostrune_blog_posts', JSON.stringify(filtered));
        window.dispatchEvent(new Event('ostrune_blog_updated'));
        window.dispatchEvent(new Event('storage'));
      }
    } catch {}
  }
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    if (slug) {
      await supabase.from('blog_posts').delete().eq('slug', slug);
    } else if (isUUID(id)) {
      await supabase.from('blog_posts').delete().eq('id', id);
    }
  } catch (err) {
    console.error('Error deleting blog post from Supabase:', err);
  }
}

export async function saveProjectToSupabase(project: PortfolioProject): Promise<PortfolioProject> {
  let updatedProject = project;

  // 1. Immediately update local cache and dispatch update event for instant real-time client hydration
  if (typeof window !== 'undefined') {
    try {
      const cached = localStorage.getItem('ostrune_portfolio_projects');
      const projectsList: PortfolioProject[] = cached ? JSON.parse(cached) : [...INITIAL_PORTFOLIO];
      const existingIdx = projectsList.findIndex((p) => p.id === project.id || p.slug === project.slug);
      if (existingIdx >= 0) {
        projectsList[existingIdx] = { ...projectsList[existingIdx], ...project };
      } else {
        projectsList.unshift(project);
      }
      localStorage.setItem('ostrune_portfolio_projects', JSON.stringify(projectsList));
      window.dispatchEvent(new Event('ostrune_portfolio_updated'));
      window.dispatchEvent(new Event('storage'));
    } catch (e) {
      console.warn('Error updating local portfolio storage', e);
    }
  }

  if (!isSupabaseConfigured()) return updatedProject;

  try {
    const supabase = createClient();

    // Enforce a unique slug so a new project is NEVER silently written over an existing one
    let slug =
      (project.slug || '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') ||
      (project.title || 'project')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') ||
      'project';

    try {
      const { data: dupes } = await supabase
        .from('portfolio_projects')
        .select('id')
        .eq('slug', slug)
        .neq('id', isUUID(project.id) ? project.id : '__new__');
      if (dupes && dupes.length > 0) {
        let candidate = slug;
        let counter = 2;
        for (;;) {
          candidate = `${slug}-${counter}`;
          const { data: taken } = await supabase
            .from('portfolio_projects')
            .select('id')
            .eq('slug', candidate)
            .maybeSingle();
          if (!taken) {
            break;
          }
          counter += 1;
        }
        slug = candidate;
      }
    } catch (e) {
      console.warn('Slug uniqueness check failed', e);
    }

    const payload: Record<string, unknown> = {
      title: project.title,
      slug,
      client_name: project.client_name,
      client_location: project.client_location || project.client_city || 'Global',
      service_type: project.service_type,
      short_description: project.short_description,
      full_description: project.full_description || project.short_description,
      cover_image_url: project.cover_image_url,
      gallery_urls: project.gallery_urls || [project.cover_image_url],
      results: project.results,
      testimonial: project.testimonial || '',
      live_url: project.live_url || '',
      is_featured: project.is_featured || false,
      tech_stack: project.tech_stack || [],
      before_metric: project.before_metric || '',
      after_metric: project.after_metric || '',
      deliverables: project.deliverables || [],
      project_duration: project.project_duration || '',
      challenge_description: project.challenge_description || '',
      solution_description: project.solution_description || '',
    };

    if (isUUID(project.id)) {
      payload.id = project.id;
    } else if (typeof globalThis.crypto?.randomUUID === 'function') {
      // New project with no stable id: assign a real UUID so it is never confused with another row
      const newId = globalThis.crypto.randomUUID();
      payload.id = newId;
      updatedProject = { ...updatedProject, id: newId, slug };
    } else {
      updatedProject = { ...updatedProject, slug };
    }

    const { data, error } = await supabase
      .from('portfolio_projects')
      .upsert(payload, { onConflict: 'id' })
      .select()
      .single();

    if (!error && data) {
      updatedProject = data as PortfolioProject;
      if (typeof window !== 'undefined') {
        try {
          const cached = localStorage.getItem('ostrune_portfolio_projects');
          const projectsList: PortfolioProject[] = cached ? JSON.parse(cached) : [...INITIAL_PORTFOLIO];
          const idx = projectsList.findIndex((p) => p.slug === updatedProject.slug);
          if (idx >= 0) projectsList[idx] = updatedProject;
          else projectsList.unshift(updatedProject);
          localStorage.setItem('ostrune_portfolio_projects', JSON.stringify(projectsList));
          window.dispatchEvent(new Event('ostrune_portfolio_updated'));
          window.dispatchEvent(new Event('storage'));
        } catch {}
      }
    } else if (error) {
      console.error('Supabase error saving project:', error);
    }
  } catch (err) {
    console.error('Error saving project to Supabase:', err);
  }
  return updatedProject;
}

export async function deleteProjectFromSupabase(id: string, slug?: string): Promise<void> {
  if (typeof window !== 'undefined') {
    try {
      const cached = localStorage.getItem('ostrune_portfolio_projects');
      if (cached) {
        let projectsList: PortfolioProject[] = JSON.parse(cached);
        projectsList = projectsList.filter((p) => p.id !== id && p.slug !== slug);
        localStorage.setItem('ostrune_portfolio_projects', JSON.stringify(projectsList));
        window.dispatchEvent(new Event('ostrune_portfolio_updated'));
        window.dispatchEvent(new Event('storage'));
      }
    } catch {}
  }

  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    if (id && isUUID(id)) await supabase.from('portfolio_projects').delete().eq('id', id);
    if (slug) await supabase.from('portfolio_projects').delete().eq('slug', slug);
  } catch (err) {
    console.error('Error deleting project from Supabase:', err);
  }
}

export async function saveTestimonialToSupabase(t: Testimonial): Promise<Testimonial> {
  if (!isSupabaseConfigured()) return t;
  try {
    const supabase = createClient();
    const payload: Record<string, unknown> = {
      client_name: t.client_name,
      client_company: t.client_company,
      client_location: t.client_location || t.client_city || 'Global',
      quote: t.quote,
      rating: t.rating || 5,
    };

    if (isUUID(t.id)) {
      payload.id = t.id;
    }

    const { data, error } = await supabase
      .from('testimonials')
      .upsert(payload)
      .select()
      .single();

    if (!error && data) {
      return data as Testimonial;
    }
  } catch (err) {
    console.error('Error saving testimonial to Supabase:', err);
  }
  return t;
}

export async function deleteTestimonialFromSupabase(id: string): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    if (id) await supabase.from('testimonials').delete().eq('id', id);
  } catch (err) {
    console.error('Error deleting testimonial from Supabase:', err);
  }
}

export async function updateLeadStatusInSupabase(id: string, status: Lead['status']): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    if (id) await supabase.from('leads').update({ status }).eq('id', id);
  } catch (err) {
    console.error('Error updating lead status in Supabase:', err);
  }
}

export async function deleteLeadFromSupabase(id: string): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    if (id) await supabase.from('leads').delete().eq('id', id);
  } catch (err) {
    console.error('Error deleting lead from Supabase:', err);
  }
}

export async function deleteTeamMemberFromSupabase(id: string): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    if (id) await supabase.from('team_members').delete().eq('id', id);
  } catch (err) {
    console.error('Error deleting team member from Supabase:', err);
  }
}

// ----------------------------------------------------
// STUDENT PROJECTS & VIDEO FEEDBACK (MSME Learnithm)
// ----------------------------------------------------

export const INITIAL_STUDENT_FEEDBACK_VIDEOS: StudentFeedbackVideo[] = [];

export const INITIAL_STUDENT_PROJECTS: StudentProject[] = [
  {
    id: 'sp-1',
    title: 'AI Medical Diagnosis & X-Ray Analysis System',
    category: 'deep_learning',
    degree: 'MCA / M.Sc CS',
    description: 'Deep Learning Convolutional Neural Network (CNN) trained on PyTorch/TensorFlow for classifying lung pathologies. Includes Flask API & React dashboard.',
    tech_stack: ['Python', 'TensorFlow', 'PyTorch', 'Flask', 'React'],
    has_documentation: true,
    has_presentation: true,
    has_certificate: true,
    has_custom_domain: true,
    demo_url: 'https://med-ai-demo.learnithm.in',
    image_url: '',
    created_at: new Date().toISOString(),
  },
  {
    id: 'sp-2',
    title: 'Full-Stack Smart Learning Management System',
    category: 'web_dev',
    degree: 'BCA / B.Tech CS',
    description: 'Next.js & Tailwind CSS responsive LMS portal with student dashboards, video streaming, quizzes, PDF certificate generator, and Razorpay/Stripe integration.',
    tech_stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Node.js'],
    has_documentation: true,
    has_presentation: true,
    has_certificate: true,
    has_custom_domain: true,
    demo_url: 'https://lms-portal.learnithm.in',
    image_url: '',
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'sp-3',
    title: 'Customer Churn & Sales Revenue Prediction ML Model',
    category: 'machine_learning',
    degree: 'B.Sc CS / MCA',
    description: 'Scikit-Learn Random Forest and XGBoost regression pipeline predicting customer churn with interactive Streamlit web dashboard and real-time visualization.',
    tech_stack: ['Python', 'Scikit-Learn', 'XGBoost', 'Pandas', 'Streamlit'],
    has_documentation: true,
    has_presentation: true,
    has_certificate: true,
    has_custom_domain: true,
    demo_url: 'https://churn-ml.learnithm.in',
    image_url: '',
    created_at: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 'sp-4',
    title: 'Autonomous Vehicle Obstacle Detection System',
    category: 'deep_learning',
    degree: 'M.Sc CS / B.Tech CS',
    description: 'YOLOv8 Computer Vision model for real-time traffic obstacle and pedestrian detection, featuring OpenCV processing and live web feed controls.',
    tech_stack: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'FastAPI'],
    has_documentation: true,
    has_presentation: true,
    has_certificate: true,
    has_custom_domain: true,
    demo_url: 'https://yolo-vision.learnithm.in',
    image_url: '',
    created_at: new Date(Date.now() - 259200000).toISOString(),
  },
];

export function getStudentFeedbackVideos(): StudentFeedbackVideo[] {
  if (typeof window === 'undefined') return INITIAL_STUDENT_FEEDBACK_VIDEOS;
  try {
    const cached = localStorage.getItem('ostrune_student_feedback');
    if (cached) {
      if (cached.includes('Ananya Sharma') || cached.includes('98.4%') || cached.includes('unsplash.com')) {
        localStorage.removeItem('ostrune_student_feedback');
        return INITIAL_STUDENT_FEEDBACK_VIDEOS;
      }
      return JSON.parse(cached);
    }
  } catch (err) {
    console.error('Error reading student feedback from localStorage:', err);
  }
  return INITIAL_STUDENT_FEEDBACK_VIDEOS;
}

export function saveStudentFeedbackLocal(videos: StudentFeedbackVideo[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('ostrune_student_feedback', JSON.stringify(videos));
    window.dispatchEvent(new Event('ostrune_student_data_updated'));
  } catch (err) {
    console.error('Error saving student feedback to localStorage:', err);
  }
}

let studentFeedbackTableMissing = false;
let studentProjectsTableMissing = false;

export async function fetchStudentFeedbackFromSupabase(): Promise<StudentFeedbackVideo[] | null> {
  if (!isSupabaseConfigured() || studentFeedbackTableMissing) return null;
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('student_feedback_videos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      studentFeedbackTableMissing = true;
      return null;
    }

    if (data) {
      saveStudentFeedbackLocal(data as StudentFeedbackVideo[]);
      return data as StudentFeedbackVideo[];
    }
  } catch {
    studentFeedbackTableMissing = true;
  }
  return null;
}

export async function saveStudentFeedbackToSupabase(item: StudentFeedbackVideo): Promise<StudentFeedbackVideo> {
  // 1. Update local cache
  const current = getStudentFeedbackVideos();
  const existingIdx = current.findIndex((v) => v.id === item.id);
  let updatedList: StudentFeedbackVideo[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = item;
  } else {
    updatedList = [item, ...current];
  }
  saveStudentFeedbackLocal(updatedList);

  // 2. Sync to Supabase if configured
  if (!isSupabaseConfigured()) return item;
  try {
    const supabase = createClient();
    const payload: Partial<StudentFeedbackVideo> = {
      student_name: item.student_name,
      degree_branch: item.degree_branch,
      project_title: item.project_title,
      project_category: item.project_category,
      video_url: item.video_url,
      thumbnail_url: item.thumbnail_url,
      rating: item.rating,
      quote: item.quote,
      is_featured: item.is_featured,
    };
    if (isUUID(item.id)) {
      payload.id = item.id;
    }

    const { data, error } = await supabase
      .from('student_feedback_videos')
      .upsert(payload)
      .select()
      .single();

    if (!error && data) {
      return data as StudentFeedbackVideo;
    }
  } catch (err) {
    console.error('Error saving student feedback to Supabase:', err);
  }
  return item;
}

export async function deleteStudentFeedbackFromSupabase(id: string): Promise<void> {
  const current = getStudentFeedbackVideos();
  const filtered = current.filter((v) => v.id !== id);
  saveStudentFeedbackLocal(filtered);

  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    if (id) {
      await supabase.from('student_feedback_videos').delete().eq('id', id);
    }
  } catch (err) {
    console.error('Error deleting student feedback from Supabase:', err);
  }
}

export function getStudentProjects(): StudentProject[] {
  if (typeof window === 'undefined') return INITIAL_STUDENT_PROJECTS;
  try {
    const cached = localStorage.getItem('ostrune_student_projects');
    if (cached) return JSON.parse(cached);
  } catch (err) {
    console.error('Error reading student projects from localStorage:', err);
  }
  return INITIAL_STUDENT_PROJECTS;
}

export function saveStudentProjectsLocal(projects: StudentProject[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('ostrune_student_projects', JSON.stringify(projects));
    window.dispatchEvent(new Event('ostrune_student_data_updated'));
  } catch (err) {
    console.error('Error saving student projects to localStorage:', err);
  }
}

export async function fetchStudentProjectsFromSupabase(): Promise<StudentProject[] | null> {
  if (!isSupabaseConfigured() || studentProjectsTableMissing) return null;
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('student_projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      studentProjectsTableMissing = true;
      return null;
    }

    if (data) {
      saveStudentProjectsLocal(data as StudentProject[]);
      return data as StudentProject[];
    }
  } catch {
    studentProjectsTableMissing = true;
  }
  return null;
}

export async function saveStudentProjectToSupabase(item: StudentProject): Promise<StudentProject> {
  const current = getStudentProjects();
  const existingIdx = current.findIndex((p) => p.id === item.id);
  let updatedList: StudentProject[];
  if (existingIdx >= 0) {
    updatedList = [...current];
    updatedList[existingIdx] = item;
  } else {
    updatedList = [item, ...current];
  }
  saveStudentProjectsLocal(updatedList);

  if (!isSupabaseConfigured()) return item;
  try {
    const supabase = createClient();
    const payload: Partial<StudentProject> = {
      title: item.title,
      category: item.category,
      degree: item.degree,
      description: item.description,
      tech_stack: item.tech_stack,
      has_documentation: item.has_documentation,
      has_presentation: item.has_presentation,
      has_certificate: item.has_certificate,
      has_custom_domain: item.has_custom_domain,
      demo_url: item.demo_url,
      image_url: item.image_url,
    };
    if (isUUID(item.id)) {
      payload.id = item.id;
    }

    const { data, error } = await supabase
      .from('student_projects')
      .upsert(payload)
      .select()
      .single();

    if (!error && data) {
      return data as StudentProject;
    }
  } catch (err) {
    console.error('Error saving student project to Supabase:', err);
  }
  return item;
}

export async function deleteStudentProjectFromSupabase(id: string): Promise<void> {
  const current = getStudentProjects();
  const filtered = current.filter((p) => p.id !== id);
  saveStudentProjectsLocal(filtered);

  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    if (id) {
      await supabase.from('student_projects').delete().eq('id', id);
    }
  } catch (err) {
    console.error('Error deleting student project from Supabase:', err);
  }
}

// Site Stats Helpers
export function getSiteStats(): SiteStat[] {
  if (typeof window === 'undefined') return INITIAL_SITE_STATS;
  try {
    const cached = localStorage.getItem('ostrune_site_stats');
    if (cached) return JSON.parse(cached);
  } catch {}
  return INITIAL_SITE_STATS;
}

export function saveSiteStatsLocal(stats: SiteStat[]): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('ostrune_site_stats', JSON.stringify(stats));
      window.dispatchEvent(new Event('ostrune_stats_updated'));
    } catch {}
  }
}

export async function fetchSiteStatsFromSupabase(): Promise<SiteStat[]> {
  if (!isSupabaseConfigured()) return getSiteStats();
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('site_stats')
      .select('*')
      .order('sort_order', { ascending: true });

    if (!error && data) {
      saveSiteStatsLocal(data as SiteStat[]);
      return data as SiteStat[];
    }
  } catch {}
  return getSiteStats();
}

export async function saveSiteStatToSupabase(stat: SiteStat): Promise<SiteStat> {
  const current = getSiteStats();
  const index = current.findIndex((s) => s.id === stat.id);
  let updatedList: SiteStat[];
  if (index >= 0) {
    updatedList = [...current];
    updatedList[index] = stat;
  } else {
    updatedList = [...current, stat];
  }
  saveSiteStatsLocal(updatedList);

  if (!isSupabaseConfigured()) return stat;
  try {
    const supabase = createClient();
    const payload: Record<string, unknown> = {
      label: stat.label,
      value: stat.value,
      suffix: stat.suffix || '',
      description: stat.description || '',
      sort_order: stat.sort_order || 0,
      updated_at: new Date().toISOString(),
    };
    if (isUUID(stat.id)) {
      payload.id = stat.id;
    }
    const { data, error } = await supabase.from('site_stats').upsert(payload).select().single();
    if (!error && data) return data as SiteStat;
  } catch (err) {
    console.error('Error saving site stat to Supabase:', err);
  }
  return stat;
}

export async function deleteSiteStatFromSupabase(id: string): Promise<void> {
  const current = getSiteStats();
  const filtered = current.filter((s) => s.id !== id);
  saveSiteStatsLocal(filtered);

  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    await supabase.from('site_stats').delete().eq('id', id);
  } catch (err) {
    console.error('Error deleting site stat from Supabase:', err);
  }
}

// Activity Feed Helpers
export function getActivityFeed(): ActivityFeedItem[] {
  if (typeof window === 'undefined') return INITIAL_ACTIVITY_FEED;
  try {
    const cached = localStorage.getItem('ostrune_activity_feed');
    if (cached) return JSON.parse(cached);
  } catch {}
  return INITIAL_ACTIVITY_FEED;
}

export function saveActivityFeedLocal(items: ActivityFeedItem[]): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('ostrune_activity_feed', JSON.stringify(items));
      window.dispatchEvent(new Event('ostrune_activity_updated'));
    } catch {}
  }
}

export async function fetchActivityFeedFromSupabase(): Promise<ActivityFeedItem[]> {
  if (!isSupabaseConfigured()) return getActivityFeed();
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('activity_feed')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      saveActivityFeedLocal(data as ActivityFeedItem[]);
      return data as ActivityFeedItem[];
    }
  } catch {}
  return getActivityFeed();
}

export async function saveActivityFeedItemToSupabase(item: ActivityFeedItem): Promise<ActivityFeedItem> {
  const current = getActivityFeed();
  const index = current.findIndex((a) => a.id === item.id);
  let updatedList: ActivityFeedItem[];
  if (index >= 0) {
    updatedList = [...current];
    updatedList[index] = item;
  } else {
    updatedList = [item, ...current];
  }
  saveActivityFeedLocal(updatedList);

  if (!isSupabaseConfigured()) return item;
  try {
    const supabase = createClient();
    const payload: Record<string, unknown> = {
      text: item.text,
      subtext: item.subtext || '',
      badge: item.badge || 'Just Now',
      is_active: item.is_active ?? true,
    };
    if (isUUID(item.id)) {
      payload.id = item.id;
    }
    const { data, error } = await supabase.from('activity_feed').upsert(payload).select().single();
    if (!error && data) return data as ActivityFeedItem;
  } catch (err) {
    console.error('Error saving activity feed item to Supabase:', err);
  }
  return item;
}

export async function deleteActivityFeedItemFromSupabase(id: string): Promise<void> {
  const current = getActivityFeed();
  const filtered = current.filter((a) => a.id !== id);
  saveActivityFeedLocal(filtered);

  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    await supabase.from('activity_feed').delete().eq('id', id);
  } catch (err) {
    console.error('Error deleting activity feed item from Supabase:', err);
  }
}

// Client Logos Helpers
export function getClientLogos(): ClientLogo[] {
  if (typeof window === 'undefined') return INITIAL_CLIENT_LOGOS;
  try {
    const cached = localStorage.getItem('ostrune_client_logos');
    if (cached) return JSON.parse(cached);
  } catch {}
  return INITIAL_CLIENT_LOGOS;
}

export function saveClientLogosLocal(logos: ClientLogo[]): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('ostrune_client_logos', JSON.stringify(logos));
      window.dispatchEvent(new Event('ostrune_logos_updated'));
    } catch {}
  }
}

export async function fetchClientLogosFromSupabase(): Promise<ClientLogo[]> {
  if (!isSupabaseConfigured()) return getClientLogos();
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('client_logos')
      .select('*')
      .order('created_at', { ascending: true });

    if (!error && data && data.length > 0) {
      saveClientLogosLocal(data as ClientLogo[]);
      return data as ClientLogo[];
    }
  } catch {}
  return getClientLogos();
}

export async function saveClientLogoToSupabase(logo: ClientLogo): Promise<ClientLogo> {
  const current = getClientLogos();
  const index = current.findIndex((l) => l.id === logo.id);
  let updatedList: ClientLogo[];
  if (index >= 0) {
    updatedList = [...current];
    updatedList[index] = logo;
  } else {
    updatedList = [...current, logo];
  }
  saveClientLogosLocal(updatedList);

  if (!isSupabaseConfigured()) return logo;
  try {
    const supabase = createClient();
    const payload: Record<string, unknown> = {
      name: logo.name,
      logo_url: logo.logo_url || '',
      link_url: logo.link_url || '',
      category: logo.category || '',
    };
    if (isUUID(logo.id)) {
      payload.id = logo.id;
    }
    const { data, error } = await supabase.from('client_logos').upsert(payload).select().single();
    if (!error && data) return data as ClientLogo;
  } catch (err) {
    console.error('Error saving client logo to Supabase:', err);
  }
  return logo;
}

export async function deleteClientLogoFromSupabase(id: string): Promise<void> {
  const current = getClientLogos();
  const filtered = current.filter((l) => l.id !== id);
  saveClientLogosLocal(filtered);

  if (!isSupabaseConfigured()) return;
  try {
    const supabase = createClient();
    await supabase.from('client_logos').delete().eq('id', id);
  } catch (err) {
    console.error('Error deleting client logo from Supabase:', err);
  }
}
