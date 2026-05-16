export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Websites' | 'Marketing' | 'Branding' | 'SEO' | 'Content';
  description: string;
  image: string;
  stats?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  author: string;
}

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'Custom responsive websites built for performance, SEO, speed, and conversions.',
    longDescription: 'At AHBANI LLC, we don\'t just build websites; we create digital experiences that convert. Our development team uses modern technologies like React and Vite to ensure your site is lightning fast and fully responsive across all devices.',
    icon: 'Globe',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    description: 'Social media marketing, paid ads, growth campaigns, and online visibility strategies.',
    longDescription: 'Grow your online presence with data-driven marketing strategies. From social media management to targeted ad campaigns, we help you reach your ideal audience and maximize your ROI.',
    icon: 'TrendingUp',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    description: 'Keyword research, on-page SEO, technical SEO, and ranking improvement.',
    longDescription: 'Be found where your customers are searching. Our SEO experts dive deep into keyword research and technical optimization to climb search engine rankings and drive organic traffic.',
    icon: 'Search',
    image: 'https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'branding',
    title: 'Branding & Identity',
    description: 'Logo direction, brand visuals, business identity, and professional online presence.',
    longDescription: 'Your brand is more than a logo. We help you define your unique identity, crafting visuals and messaging that resonate with your audience and build lasting trust.',
    icon: 'Palette',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'content',
    title: 'Content Creation',
    description: 'Social media content, blog content, visuals, reels strategy, and brand storytelling.',
    longDescription: 'Engaging stories that spark action. Our creative team produces high-quality visuals and written content tailored to your brand\'s voice and platforms.',
    icon: 'Layout',
    image: 'https://images.unsplash.com/photo-1493119508027-2b584f234d6c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'strategy',
    title: 'Business Growth Strategy',
    description: 'Analytics, funnels, conversion optimization, and long-term digital planning.',
    longDescription: 'Scale your business with a clear roadmap. We analyze your data and build optimized funnels to ensure long-term growth in the digital landscape.',
    icon: 'BarChart3',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern E-commerce Platform',
    category: 'Websites',
    description: 'High-performance online store for a luxury fashion brand.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    stats: '150% increase in sales'
  },
  {
    id: '2',
    title: 'B2B Growth Campaign',
    category: 'Marketing',
    description: 'Strategic lead generation campaign for a tech startup.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800',
    stats: '500+ qualified leads'
  },
  {
    id: '3',
    title: 'Visual Identity System',
    category: 'Branding',
    description: 'Complete rebranding for a sustainable coffee chain.',
    image: 'https://images.unsplash.com/photo-1525904097878-94fb15835963?auto=format&fit=crop&q=80&w=800',
    stats: 'Global brand recognition'
  },
  {
    id: '4',
    title: 'SEO Dominance Project',
    category: 'SEO',
    description: 'Search engine optimization for a real estate agency.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
    stats: 'Top 3 for 50 keywords'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of AI in Web Development',
    excerpt: 'How artificial intelligence is changing the way we build and interact with websites.',
    date: 'May 12, 2026',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    author: 'AHBANI LLC Team'
  },
  {
    id: '2',
    title: '5 SEO Trends to Watch in 2026',
    excerpt: 'Stay ahead of the curve with these critical SEO strategies for the coming year.',
    date: 'May 10, 2026',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&q=80&w=800',
    author: 'Marketing Expert'
  }
];
