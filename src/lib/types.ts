export interface User {
  id: string;
  github_id: number;
  username: string;
  email: string | null;
  name: string | null;
  avatar_url: string | null;
  bio: string | null;
  location: string | null;
  website: string | null;
  twitter: string | null;
  plan: 'free' | 'pro' | 'lifetime';
  stripe_customer_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Portfolio {
  id: string;
  user_id: string;
  theme: 'cosmic' | 'minimal' | 'bold';
  subdomain: string | null;
  custom_domain: string | null;
  featured_repos: number[];
  show_contributions: boolean;
  show_skills: boolean;
  custom_css: string | null;
  settings: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Repo {
  id: string;
  user_id: string;
  github_id: number;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  is_private: boolean;
  updated_at: string;
}

export interface Skill {
  id: string;
  user_id: string;
  name: string;
  percentage: number;
  color: string;
  category: 'language' | 'framework' | 'tool';
}

export interface Theme {
  id: 'cosmic' | 'minimal' | 'bold';
  name: string;
  description: string;
  preview: string;
  isPro: boolean;
}
