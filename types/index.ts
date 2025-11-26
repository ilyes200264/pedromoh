export interface Feature {
  id: string
  name: string
  category: string
  description: string
  priority: 'Priority' | 'Important' | 'Standard'
}

export interface Opportunity {
  id: string
  title: string
  description: string
  category: 'UX & Conversion' | 'Business & Monetization' | 'AI & Automation'
}

export interface RoadmapPhase {
  id: string
  title: string
  duration: string
  impact: 'Low' | 'Medium' | 'High'
  complexity: 'Low' | 'Medium' | 'High'
  items: string[]
}

export interface KeyMetric {
  id: string
  label: string
  score: 'Need improvement' | 'Good' | 'Strong potential'
}

export interface CompetitorFeature {
  feature: string
  bidbid: string
  maxx: string
  stockroom: string
}

