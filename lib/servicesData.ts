import {
  Gauge,
  Video,
  Code2,
  Smartphone,
  Search,
  MapPin,
  Target,
  Zap,
  LucideIcon,
} from 'lucide-react';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  category: 'build' | 'search' | 'growth';
  icon: LucideIcon;
  badge: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  timeline: string;
  painPoints: string[];
  auditProcess: string[];
  results: string;
  faqs: ServiceFAQ[];
}

export const SERVICES_DETAIL_MAP: Record<string, ServiceDetail> = {
  'website-development': {
    id: 'web-dev',
    slug: 'website-development',
    category: 'build',
    icon: Code2,
    badge: 'Any Platform or Custom Build',
    title: 'Business Websites & E-Commerce Stores',
    h1: 'Custom Business Websites & High-Converting Storefronts',
    metaTitle: 'Custom Business Websites & E-Commerce Development | Ostrune',
    metaDescription:
      'High-converting business websites, portals, and e-commerce stores built on the right platform for your goals—custom code, Shopify, WordPress, or Wix.',
    tagline:
      'Whether you need a custom-engineered web portal or an easy-to-manage Shopify, WordPress, or Wix storefront, we match the platform to your budget and growth plan.',
    timeline: '7–14 Days',
    painPoints: [
      'Current website looks dated, loads slowly, or confuses first-time buyers?',
      'Internal team struggles to update prices, pages, or blog posts easily?',
      'Not sure whether a custom web build, Shopify, or WordPress fits best long term?',
    ],
    auditProcess: [
      'Right-Fit Platform Selection: Custom full-stack web builds, Shopify, WordPress, WooCommerce, or Wix—chosen for your budget and team workflow.',
      'Conversion-First Page Layout: Clear offer positioning, mobile-friendly navigation, and low-friction inquiry or checkout steps.',
      'Payments & Search Readiness: Stripe, PayPal, Razorpay setup plus clean metadata and sub-second mobile speed.',
    ],
    results: 'Sub-Second Mobile Load • 99.9% Uptime • Full Owner Control',
    faqs: [
      {
        question: 'Which website platforms do you build on?',
        answer:
          'We match the platform to your business stage: custom web software for unique portals and SaaS tools, Shopify or WooCommerce for e-commerce brands, and WordPress or Wix when your team wants effortless visual editing.',
      },
      {
        question: 'Can you integrate Stripe, PayPal, or local payment gateways?',
        answer:
          'Yes. We configure international checkout gateways including Stripe, PayPal, and Razorpay along with automated order and lead alerts.',
      },
      {
        question: 'How long does a business website take to launch?',
        answer:
          'Most company websites launch in 7 to 14 days, while custom multi-role portals or full e-commerce migrations take 2 to 4 weeks.',
      },
      {
        question: 'Do I own my website and domain completely?',
        answer:
          'Yes. Your domain, hosting account, storefront, and source files stay 100% under your company accounts from day one.',
      },
    ],
  },
  'seo-optimization': {
    id: 'seo',
    slug: 'seo-optimization',
    category: 'search',
    icon: Search,
    badge: 'SEO • AEO • GEO',
    title: 'Complete Search Growth (On-Page, Off-Page, Technical, AEO & GEO)',
    h1: 'SEO, AEO & GEO Optimization for Google and AI Search Engines',
    metaTitle: 'On-Page, Off-Page, Technical SEO, AEO & GEO Agency | Ostrune',
    metaDescription:
      'Capture top Google rankings and get cited in ChatGPT, Perplexity, and AI Overviews. Full On-Page, Off-Page, Technical SEO, AEO, and GEO services.',
    tagline:
      'Modern visibility goes beyond classic blue links. We combine Technical, On-Page, and Off-Page SEO with AEO and GEO so buyers find and trust you on both Google and AI answer engines.',
    timeline: '14–30 Days Initial Rollout',
    painPoints: [
      'Competitors appear in Google top 3 and AI answers while your business stays invisible?',
      'Wasting retainer budget on generic blog posts or low-quality backlinks that never bring buyers?',
      'Website lacks structured entity schema, fast mobile vitals, and citation-ready pages?',
    ],
    auditProcess: [
      'Technical SEO & Crawl Hygiene: Optimize mobile Core Web Vitals (LCP < 1.2s, INP < 200ms), clean XML sitemaps, canonicals, and AI crawler access.',
      'On-Page SEO & Answer-First Copy (AEO): Map high-intent buyer searches, add direct 40–60 word Q&A blocks, and wire Service + FAQ JSON-LD schemas for Google AI Overviews.',
      'Off-Page Authority & GEO Citations: Strengthen brand entity signals across LinkedIn, Google Business Profile, directories, digital PR, and add llms.txt + citable data tables for ChatGPT and Perplexity.',
    ],
    results: 'Higher Google & AI Citations • Clean Crawl Health • Buyer-Intent Traffic',
    faqs: [
      {
        question: 'What is the difference between SEO, AEO, and GEO?',
        answer:
          'Traditional SEO helps your pages rank in Google search results. AEO (Answer Engine Optimization) structures direct answers and FAQ schema for Google AI Overviews and voice results. GEO (Generative Engine Optimization) formats verifiable facts, tables, entity schemas, and llms.txt so AI tools like ChatGPT, Perplexity, and Claude cite your brand directly.',
      },
      {
        question: 'Do you handle both On-Page and Off-Page SEO?',
        answer:
          'Yes. On-Page covers keyword intent, headings, internal links, and schema markup; Off-Page builds brand authority through clean industry citations, consistent directory listings, digital PR assets, and trusted review profiles.',
      },
      {
        question: 'How soon do Technical SEO and AEO improvements take effect?',
        answer:
          'Technical crawl fixes, Core Web Vitals improvements, and structured JSON-LD indexing updates usually reflect in Google Search Console within 2 to 4 weeks, while broader competitive keyword and AI citation authority compounds over 60 to 90 days.',
      },
      {
        question: 'Can you optimize an existing WordPress or Shopify site without rebuilding?',
        answer:
          'Yes. We regularly audit and upgrade existing Shopify, WordPress, and custom sites in place—fixing speed, schema, content structure, and off-page citations cleanly.',
      },
    ],
  },
  'website-speed-upgrade': {
    id: 'website-upgrade',
    slug: 'website-speed-upgrade',
    category: 'search',
    icon: Gauge,
    badge: 'Performance & Vitals Rescue',
    title: 'Website Speed & Conversion Overhaul',
    h1: 'Website Speed & Core Web Vitals Optimization Services',
    metaTitle: 'Website Speed & Core Web Vitals Optimization | Ostrune',
    metaDescription:
      'Turn your slow legacy website into a sub-second sales engine passing mobile Core Web Vitals (95+ score) without losing search equity.',
    tagline:
      'Turn a sluggish 4-second website into a fast, clear buying experience that passes Google Core Web Vitals and keeps ad clicks from bouncing.',
    timeline: '5–7 Business Days',
    painPoints: [
      'Mobile visitors waiting 3 to 6 seconds before seeing your headline?',
      'Search rankings dropping after failing Google Core Web Vitals checks?',
      'Paying for ads while slow pages bleed prospective inquiries?',
    ],
    auditProcess: [
      'Speed & Bloat Elimination: Compress media, defer render-blocking scripts, and strip unused plugins.',
      'Technical Link Preservation: Keep existing ranking URLs intact with proper canonicals and redirects.',
      'Conversion Flow Refresh: Sharpen headlines, mobile button placement, and form friction.',
    ],
    results: '< 0.9s Mobile Load • 95+ Core Web Vitals • Higher Lead Conversion',
    faqs: [
      {
        question: 'How fast can you upgrade a slow website?',
        answer:
          'Most website speed and conversion overhauls ship within 5 to 7 business days, targeting sub-second mobile rendering and 90+ PageSpeed scores.',
      },
      {
        question: 'Will a redesign hurt my current Google rankings?',
        answer:
          'When executed properly, speed and technical SEO repairs lift rankings. We preserve all existing URL paths and metadata cleanly.',
      },
    ],
  },
  'app-development': {
    id: 'app-dev',
    slug: 'app-development',
    category: 'build',
    icon: Smartphone,
    badge: 'iOS, Android & Portals',
    title: 'Mobile & Web Application Development',
    h1: 'Cross-Platform Mobile & Customer App Development',
    metaTitle: 'Mobile & Web App Development Services | Ostrune',
    metaDescription:
      'Launch reliable iOS, Android, and customer portal applications on one clean codebase with weekly working builds and cloud data sync.',
    tagline:
      'One clean codebase powering smooth iOS, Android, and browser customer experiences without paying inflated agency quotes.',
    timeline: '2–5 Weeks',
    painPoints: [
      'Quoted $50,000+ by agencies just to test your first mobile product?',
      'Need secure customer logins, bookings, payments, and real-time sync?',
    ],
    auditProcess: [
      'Single-Codebase Mobile Engineering: Native performance on iOS and Android simultaneously.',
      'Reliable Cloud Backends & Roles: Secure logins, notifications, and admin dashboards.',
      'App Store & Play Store Publishing: Full compliance checks through store approval.',
    ],
    results: 'iOS & Android Ready • Weekly Working Builds • 50% Faster Delivery',
    faqs: [
      {
        question: 'Do you build apps for both Apple iOS and Android?',
        answer:
          'Yes. We use modern cross-platform architecture so a single codebase powers both iOS and Android cleanly at roughly half the cost and timeline.',
      },
      {
        question: 'Do you handle App Store and Google Play submission?',
        answer:
          'Yes, we assist through store screenshots, compliance checks, and production release.',
      },
    ],
  },
  'local-business-marketing': {
    id: 'local-business',
    slug: 'local-business-marketing',
    category: 'search',
    icon: MapPin,
    badge: 'Local Maps & Reviews',
    title: 'Local SEO & Google Map Pack Growth',
    h1: 'Local Business Marketing & Google Map Pack SEO',
    metaTitle: 'Local SEO & Google Map Pack Growth | Ostrune',
    metaDescription:
      'Rank higher in local Google Map 3-packs, unify business citations, and turn satisfied clients into steady 5-star reviews.',
    tagline:
      'Show up first when nearby buyers search on Google Maps, complete with consistent citations and steady customer reviews.',
    timeline: '14–30 Days',
    painPoints: [
      'Local competitors taking the top 3 map spots above your phone number?',
      'Inconsistent addresses or phone listings confusing search engines?',
    ],
    auditProcess: [
      'Google Business Profile Tuning: Optimize primary categories, services, photos, and local Q&A.',
      'Off-Page Citation Alignment: Fix NAP listings across trusted directories and AI data aggregators.',
      'Review Collection Flow: Simple post-purchase SMS/WhatsApp prompts for real customer reviews.',
    ],
    results: 'Stronger Local Map Visibility • Verified Citations • More Inbound Calls',
    faqs: [
      {
        question: 'Does local SEO also help AI search tools recommend my business?',
        answer:
          'Yes. Consistent directory citations, Google Business Profile attributes, and verified reviews are top trust signals used by both Google Maps and AI assistants.',
      },
    ],
  },
  'ugc-video-ads': {
    id: 'ugc-ads',
    slug: 'ugc-video-ads',
    category: 'growth',
    icon: Video,
    badge: 'Short-Form Ad Creative',
    title: 'UGC Video Ads for E-Commerce & DTC',
    h1: 'UGC Video Ads Production for Meta, Reels & TikTok',
    metaTitle: 'UGC Video Ads Agency for E-Commerce & DTC | Ostrune',
    metaDescription:
      'Creator-led UGC video ads scripted with strong problem hooks to stop thumb scrolling and lower customer acquisition costs.',
    tagline:
      'Natural problem-solution video hooks engineered for vertical social feeds where stiff studio commercials get skipped.',
    timeline: '5–7 Days',
    painPoints: [
      'Static image ads fatiguing every week on Instagram and Facebook?',
      'High cost-per-click because ads feel like obvious commercials?',
    ],
    auditProcess: [
      'Hook Scripting: Write 5–10 problem-first opening angles tailored to buyer objections.',
      'Vertical 9:16 Editing: Fast-paced cuts, readable captions, and product demo callouts.',
    ],
    results: 'Tested Creative Hooks • Built for Reels & TikTok • Lower Ad Fatigue',
    faqs: [
      {
        question: 'How fast are UGC video ad variations ready?',
        answer:
          'Hooks and scripts are ready in 48 hours, with finished edited 15–30 second ad variations delivered within 5 to 7 days.',
      },
    ],
  },
  'meta-ads': {
    id: 'meta-ads',
    slug: 'meta-ads',
    category: 'growth',
    icon: Target,
    badge: 'Paid Social & CAPI',
    title: 'Meta & LinkedIn Paid Acquisition',
    h1: 'Meta & LinkedIn Performance Ads Management',
    metaTitle: 'Meta & LinkedIn Ads Management Agency | Ostrune',
    metaDescription:
      'Full-funnel Meta and LinkedIn campaigns backed by server-side Conversion API (CAPI) tracking for accurate ROAS and qualified B2B/DTC leads.',
    tagline:
      'Clean server-side conversion tracking paired with targeted Meta and LinkedIn acquisition campaigns.',
    timeline: 'Ongoing / 7-Day Launch',
    painPoints: [
      'Lost conversion tracking accuracy after browser privacy changes?',
      'Spending budget on broad clicks that never book calls or buy?',
    ],
    auditProcess: [
      'Server-Side CAPI Wiring: Send deduplicated purchase and lead events reliably.',
      'Prospecting + Retargeting Structure: Separate cold education hooks from direct-offer retargeting.',
    ],
    results: 'Accurate Attribution • Structured Retargeting • Controlled CPA',
    faqs: [
      {
        question: 'Why does server-side tracking (CAPI) matter for Meta Ads?',
        answer:
          'Browser blockers hide up to 30% of conversions. Server-side CAPI restores clean event signals so Meta optimizes toward actual buyers.',
      },
    ],
  },
  'sales-growth-cro': {
    id: 'sales-growth-cro',
    slug: 'sales-growth-cro',
    category: 'growth',
    icon: Zap,
    badge: 'Conversion Funnels',
    title: 'Conversion Rate Optimization (CRO) & Lead Routing',
    h1: 'Conversion Rate Optimization & Lead Intake Funnels',
    metaTitle: 'Conversion Rate Optimization (CRO) Agency | Ostrune',
    metaDescription:
      'Turn existing website visitors into booked consultations with clear multi-step forms and instant CRM / WhatsApp notifications.',
    tagline:
      'Stop losing warm traffic to clunky forms—capture and qualify inquiries instantly.',
    timeline: '3–5 Business Days',
    painPoints: [
      'Getting steady visitors without enough qualified inquiries?',
      'Slow manual responses letting warm prospects cool off?',
    ],
    auditProcess: [
      'Friction Removal: Replace cluttered contact pages with clear guided steps.',
      'Instant Dispatch: Push qualified leads straight to your CRM, inbox, and WhatsApp.',
    ],
    results: 'Higher Form Completion • Instant Team Alerts • Cleaner Lead Quality',
    faqs: [
      {
        question: 'Can you connect lead forms to WhatsApp and my CRM?',
        answer:
          'Yes. Every submission triggers instant email and CRM webhooks plus optional direct WhatsApp handoff.',
      },
    ],
  },
};

export const ALL_SERVICES_LIST: ServiceDetail[] = Object.values(SERVICES_DETAIL_MAP);

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DETAIL_MAP[slug];
}
