// Category Types
export interface Subcategory {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  eventCount: number;
  color: string;
  subcategories: Subcategory[];
}

// Host Types
export interface HostSocials {
  twitter?: string;
  linkedin?: string;
  website?: string;
  instagram?: string;
  github?: string;
  dribbble?: string;
}

export interface Host {
  id: string;
  username: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  bio: string;
  verified: boolean;
  rating: number;
  reviewCount: number;
  followerCount: number;
  eventCount: number;
  totalAttendees: number;
  socials: HostSocials;
  badges: string[];
  joinedAt: string;
}

// Event Types
export type EventFormat = 'webinar' | 'workshop' | 'conference' | 'meeting' | 'recording';
export type EventStatus = 'draft' | 'upcoming' | 'live' | 'ended' | 'cancelled';
export type EventLevel = 'beginner' | 'intermediate' | 'advanced' | 'all';
export type PricingType = 'free' | 'paid';
export type PlatformType = 'zoom' | 'google-meet' | 'custom' | 'in-person';

export interface TicketTier {
  id: string;
  name: string;
  price: number;
  currency: string;
  benefits: string[];
}

export interface EventPricing {
  type: PricingType;
  tiers?: TicketTier[];
}

export interface EventPlatform {
  type: PlatformType;
  link?: string;
  address?: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  duration: number;
}

export interface Speaker {
  name: string;
  title: string;
  avatar: string;
  bio: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Event {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  thumbnail: string;
  format: EventFormat;
  categoryId: string;
  tags: string[];
  hostId: string;
  startDate: string;
  endDate: string;
  timezone: string;
  duration: number;
  status: EventStatus;
  isFeatured: boolean;
  language: string;
  level: EventLevel;
  capacity: number;
  registeredCount: number;
  rating: number;
  reviewCount: number;
  pricing: EventPricing;
  platform: EventPlatform;
  agenda: AgendaItem[];
  speakers: Speaker[];
  faqs: FAQ[];
  recordingUrl?: string;
  createdAt: string;
}

// Review Types
export interface Review {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  createdAt: string;
  helpful: number;
}

// Tag Types
export interface Tag {
  id: string;
  name: string;
  slug: string;
  count: number;
}

// User Types
export type UserRole = 'guest' | 'attendee' | 'host' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
}

// Registration Types
export interface Registration {
  id: string;
  eventId: string;
  userId: string;
  ticketTierId?: string;
  registeredAt: string;
  checkedIn: boolean;
  checkedInAt?: string;
}

// Purchase Types
export interface Purchase {
  id: string;
  eventId: string;
  userId: string;
  ticketTierId: string;
  amount: number;
  currency: string;
  purchasedAt: string;
}

// Message Types
export interface Message {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: string;
  isHost: boolean;
}

// Filter Types
export interface EventFilters {
  search?: string;
  category?: string;
  format?: EventFormat[];
  dateRange?: 'today' | 'this-week' | 'this-month' | 'custom';
  customDateStart?: string;
  customDateEnd?: string;
  priceType?: 'free' | 'paid' | 'all';
  priceMin?: number;
  priceMax?: number;
  language?: string;
  level?: EventLevel[];
  tags?: string[];
}

export type SortOption = 'relevance' | 'soonest' | 'popular' | 'highest-rated' | 'newest';
