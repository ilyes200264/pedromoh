import { Feature, Opportunity, RoadmapPhase, KeyMetric, CompetitorFeature } from '@/types'

export const requestedFeatures: Feature[] = [
  {
    id: '1',
    name: 'Twilio SMS – Auction Notifications',
    category: 'Notification',
    description: 'If someone outbids you, an SMS is automatically sent to the user.',
    priority: 'Priority',
  },
  {
    id: '2',
    name: 'Regional Filter and Sitemap Fixed',
    category: 'SEO',
    description: 'Currently, only the Ottawa region works correctly in Browse and Sitemap. Filters and regional navigation need to be fixed.',
    priority: 'Priority',
  },
  {
    id: '3',
    name: 'Internal Delivery System',
    category: 'Logistics',
    description: 'Implementation of an internally managed delivery module (zones, rates, deadlines, tracking).',
    priority: 'Important',
  },
  {
    id: '4',
    name: 'Postal Code Geolocation',
    category: 'UX',
    description: 'Search and filter products and auctions by postal code and geographic radius.',
    priority: 'Important',
  },
  {
    id: '5',
    name: 'SEO Optimization',
    category: 'SEO',
    description: 'Work on metadata, regional pages, categories, content, and internal linking for better positioning.',
    priority: 'Priority',
  },
  {
    id: '6',
    name: 'Smart Recommendations',
    category: 'AI',
    description: 'Personalized auction suggestions based on browsing history, categories, and user behavior.',
    priority: 'Important',
  },
  {
    id: '7',
    name: 'AI Chatbot Connected to User Panel',
    category: 'AI',
    description: 'An AI-powered chatbot capable of answering questions using account data (auctions, history, preferences).',
    priority: 'Important',
  },
  {
    id: '8',
    name: 'Accessibility for People with Disabilities',
    category: 'UX',
    description: 'Compliance with accessibility best practices (contrasts, keyboard navigation, alt texts, button sizes, ARIA).',
    priority: 'Priority',
  },
  {
    id: '9',
    name: 'Loyalty Program (Points)',
    category: 'Business',
    description: 'Points and rewards system to encourage retention, repeated auctions, and referrals.',
    priority: 'Important',
  },
  {
    id: '10',
    name: 'Automation of Events Between App and Site',
    category: 'Automation',
    description: 'Automate the creation of events or auctions on the website from products listed in the mobile application.',
    priority: 'Important',
  },
  {
    id: '11',
    name: 'Batch Selling (like Maxx.ca)',
    category: 'Business',
    description: 'Ability to sell in batches (1, 5, 15, 25) with a single image upload, inspired by maxx.ca and thestockroom.ca.',
    priority: 'Important',
  },
]

export const additionalOpportunities: Opportunity[] = [
  {
    id: 'ux-1',
    title: 'User Dashboard Redesign',
    description: 'Active auctions, history, points, recommendations, recent activity.',
    category: 'UX & Conversion',
  },
  {
    id: 'ux-2',
    title: 'Conversion-Oriented Product Page',
    description: 'Visible countdown, reference price, trust indicator, optimized photo gallery.',
    category: 'UX & Conversion',
  },
  {
    id: 'ux-3',
    title: 'Gamified Onboarding',
    description: 'Welcome points, badges, tutorial "How to win your first auctions".',
    category: 'UX & Conversion',
  },
  {
    id: 'biz-1',
    title: 'Smart Auto-Bid',
    description: 'The system automatically bids up to a defined ceiling.',
    category: 'Business & Monetization',
  },
  {
    id: 'biz-2',
    title: 'BidBoost Subscriptions',
    description: 'Bronze / Silver / Gold with benefits: priority notifications, bonus points, reduced shipping, etc.',
    category: 'Business & Monetization',
  },
  {
    id: 'biz-3',
    title: 'Dynamic "Buy Now" Mode',
    description: 'Immediate purchase option when auction activity is low.',
    category: 'Business & Monetization',
  },
  {
    id: 'biz-4',
    title: '"Last Chance", "Flash Deals" Pages and Complementary Marketplace',
    description: 'To avoid losing inventory.',
    category: 'Business & Monetization',
  },
  {
    id: 'ia-1',
    title: 'Final Price Prediction and Win Probability',
    description: 'AI algorithm to estimate final price and success chances of an auction.',
    category: 'AI & Automation',
  },
  {
    id: 'ia-2',
    title: 'Automatic Tags and Categorization',
    description: 'From product images, automatic generation of tags and categories.',
    category: 'AI & Automation',
  },
  {
    id: 'ia-3',
    title: 'Suspicious Behavior Detection and Fraud Prevention',
    description: 'Automatic detection system for suspicious patterns and fraud protection.',
    category: 'AI & Automation',
  },
  {
    id: 'ia-4',
    title: 'AI-Assisted Moderation',
    description: 'For descriptions and photos, with automatic validation and flags.',
    category: 'AI & Automation',
  },
]

export const roadmapPhases: RoadmapPhase[] = [
  {
    id: 'phase-1',
    title: 'Foundations & Fixes',
    duration: '6-8 weeks',
    impact: 'High',
    complexity: 'Medium',
    items: [
      'Fix regional filters & sitemap',
      'Basic UI improvements (navigation, visual consistency)',
      'Twilio SMS integration (outbid notification)',
      'Initial SEO optimizations',
    ],
  },
  {
    id: 'phase-2',
    title: 'Enhanced Experience',
    duration: '8-10 weeks',
    impact: 'High',
    complexity: 'High',
    items: [
      'Loyalty program (points)',
      'Batch selling like Maxx.ca',
      'Postal code geolocation',
      'Internal delivery system',
      'Smart recommendations (MVP)',
    ],
  },
  {
    id: 'phase-3',
    title: 'Advanced AI & Automation',
    duration: '10-12 weeks',
    impact: 'Medium',
    complexity: 'High',
    items: [
      'AI chatbot connected to user panel',
      'Prediction AI (final price, win probability)',
      'App → site event automation',
      'Anti-fraud system & AI-assisted moderation',
      'Expansion of regional pages / categories for SEO',
    ],
  },
]

export const keyMetrics: KeyMetric[] = [
  {
    id: 'ux',
    label: 'UX Clarity',
    score: 'Need improvement',
  },
  {
    id: 'tech',
    label: 'Technical Foundations',
    score: 'Good',
  },
  {
    id: 'seo',
    label: 'SEO / Performance',
    score: 'Need improvement',
  },
  {
    id: 'growth',
    label: 'Growth Potential',
    score: 'Strong potential',
  },
]

export const competitorFeatures: CompetitorFeature[] = [
  {
    feature: 'Batch Selling',
    bidbid: 'Not available',
    maxx: 'Available',
    stockroom: 'Available',
  },
  {
    feature: 'Mobile Experience',
    bidbid: 'Needs improvement',
    maxx: 'Optimized',
    stockroom: 'Optimized',
  },
  {
    feature: 'Product Recommendations',
    bidbid: 'Limited',
    maxx: 'Present',
    stockroom: 'Present',
  },
  {
    feature: 'Loyalty & Community',
    bidbid: 'In development',
    maxx: 'Established',
    stockroom: 'Established',
  },
  {
    feature: 'Interface Modernity',
    bidbid: 'Needs modernization',
    maxx: 'Modern',
    stockroom: 'Modern',
  },
  {
    feature: 'AI Features Presence',
    bidbid: 'No',
    maxx: 'Partial',
    stockroom: 'Partial',
  },
]
