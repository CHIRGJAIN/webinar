import { 
  Event, 
  Category, 
  Host, 
  Review, 
  Tag, 
  EventFilters, 
  SortOption,
  Registration,
  Purchase,
  Message
} from '@/types';

// Import mock data
import categoriesData from '@/mock-data/categories.json';
import eventsData from '@/mock-data/events.json';
import hostsData from '@/mock-data/hosts.json';
import reviewsData from '@/mock-data/reviews.json';
import tagsData from '@/mock-data/tags.json';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const randomDelay = () => delay(200 + Math.random() * 300);

// Categories
export async function listCategories(): Promise<Category[]> {
  await randomDelay();
  return categoriesData as Category[];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  await randomDelay();
  const category = (categoriesData as Category[]).find(c => c.slug === slug);
  return category || null;
}

// Tags
export async function listTags(): Promise<Tag[]> {
  await randomDelay();
  return tagsData as Tag[];
}

export async function getTrendingTags(limit = 10): Promise<Tag[]> {
  await randomDelay();
  return (tagsData as Tag[])
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

// Hosts
export async function listHosts(): Promise<Host[]> {
  await randomDelay();
  return hostsData as Host[];
}

export async function getTopHosts(limit = 6): Promise<Host[]> {
  await randomDelay();
  return (hostsData as Host[])
    .sort((a, b) => b.followerCount - a.followerCount)
    .slice(0, limit);
}

export async function getHost(username: string): Promise<Host | null> {
  await randomDelay();
  const host = (hostsData as Host[]).find(h => h.username === username);
  return host || null;
}

// Events
export async function listEvents(
  filters?: EventFilters, 
  sort: SortOption = 'relevance',
  page = 1,
  limit = 12
): Promise<{ events: Event[]; total: number; hasMore: boolean }> {
  await randomDelay();
  
  let events = [...(eventsData as Event[])];
  
  // Apply filters
  if (filters) {
    if (filters.search) {
      const search = filters.search.toLowerCase();
      events = events.filter(e => 
        e.title.toLowerCase().includes(search) ||
        e.subtitle.toLowerCase().includes(search) ||
        e.tags.some(t => t.toLowerCase().includes(search))
      );
    }
    
    if (filters.category) {
      events = events.filter(e => e.categoryId === filters.category);
    }
    
    if (filters.format && filters.format.length > 0) {
      events = events.filter(e => filters.format!.includes(e.format));
    }
    
    if (filters.priceType && filters.priceType !== 'all') {
      events = events.filter(e => e.pricing.type === filters.priceType);
    }
    
    if (filters.level && filters.level.length > 0) {
      events = events.filter(e => filters.level!.includes(e.level));
    }
    
    if (filters.tags && filters.tags.length > 0) {
      events = events.filter(e => 
        filters.tags!.some(tag => e.tags.includes(tag))
      );
    }
    
    if (filters.dateRange) {
      const now = new Date();
      const startOfDay = new Date(now.setHours(0, 0, 0, 0));
      
      switch (filters.dateRange) {
        case 'today':
          events = events.filter(e => {
            const eventDate = new Date(e.startDate);
            return eventDate.toDateString() === new Date().toDateString();
          });
          break;
        case 'this-week':
          const weekEnd = new Date(startOfDay);
          weekEnd.setDate(weekEnd.getDate() + 7);
          events = events.filter(e => {
            const eventDate = new Date(e.startDate);
            return eventDate >= startOfDay && eventDate <= weekEnd;
          });
          break;
        case 'this-month':
          const monthEnd = new Date(startOfDay);
          monthEnd.setMonth(monthEnd.getMonth() + 1);
          events = events.filter(e => {
            const eventDate = new Date(e.startDate);
            return eventDate >= startOfDay && eventDate <= monthEnd;
          });
          break;
      }
    }
  }
  
  // Apply sorting
  switch (sort) {
    case 'soonest':
      events.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
      break;
    case 'popular':
      events.sort((a, b) => b.registeredCount - a.registeredCount);
      break;
    case 'highest-rated':
      events.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      events.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    default:
      // Relevance - featured first, then by registration count
      events.sort((a, b) => {
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return b.registeredCount - a.registeredCount;
      });
  }
  
  const total = events.length;
  const start = (page - 1) * limit;
  const paginatedEvents = events.slice(start, start + limit);
  
  return {
    events: paginatedEvents,
    total,
    hasMore: start + limit < total
  };
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  await randomDelay();
  const event = (eventsData as Event[]).find(e => e.slug === slug);
  return event || null;
}

export async function getFeaturedEvents(limit = 4): Promise<Event[]> {
  await randomDelay();
  return (eventsData as Event[])
    .filter(e => e.isFeatured && e.status !== 'ended')
    .slice(0, limit);
}

export async function getUpcomingEvents(limit = 8): Promise<Event[]> {
  await randomDelay();
  return (eventsData as Event[])
    .filter(e => e.status === 'upcoming' || e.status === 'live')
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, limit);
}

export async function getLiveEvents(): Promise<Event[]> {
  await randomDelay();
  return (eventsData as Event[]).filter(e => e.status === 'live');
}

export async function getEventsByCategory(categoryId: string, limit = 8): Promise<Event[]> {
  await randomDelay();
  return (eventsData as Event[])
    .filter(e => e.categoryId === categoryId)
    .slice(0, limit);
}

export async function getEventsByHost(hostId: string): Promise<Event[]> {
  await randomDelay();
  return (eventsData as Event[]).filter(e => e.hostId === hostId);
}

export async function getRelatedEvents(eventId: string, limit = 4): Promise<Event[]> {
  await randomDelay();
  const event = (eventsData as Event[]).find(e => e.id === eventId);
  if (!event) return [];
  
  return (eventsData as Event[])
    .filter(e => e.id !== eventId && (
      e.categoryId === event.categoryId ||
      e.tags.some(t => event.tags.includes(t))
    ))
    .slice(0, limit);
}

// Reviews
export async function getEventReviews(eventId: string): Promise<Review[]> {
  await randomDelay();
  return (reviewsData as Review[]).filter(r => r.eventId === eventId);
}

export async function addReview(review: Omit<Review, 'id' | 'createdAt' | 'helpful'>): Promise<Review> {
  await randomDelay();
  const newReview: Review = {
    ...review,
    id: `rev-${Date.now()}`,
    createdAt: new Date().toISOString(),
    helpful: 0
  };
  return newReview;
}

// Registration & Purchase (uses localStorage)
export async function registerForEvent(eventId: string, userId: string): Promise<Registration> {
  await randomDelay();
  
  const registration: Registration = {
    id: `reg-${Date.now()}`,
    eventId,
    userId,
    registeredAt: new Date().toISOString(),
    checkedIn: false
  };
  
  // Store in localStorage
  const registrations = JSON.parse(localStorage.getItem('registrations') || '[]');
  registrations.push(registration);
  localStorage.setItem('registrations', JSON.stringify(registrations));
  
  return registration;
}

export async function purchaseTicket(
  eventId: string, 
  userId: string, 
  tierId: string,
  amount: number,
  currency: string
): Promise<Purchase> {
  await randomDelay();
  
  const purchase: Purchase = {
    id: `pur-${Date.now()}`,
    eventId,
    userId,
    ticketTierId: tierId,
    amount,
    currency,
    purchasedAt: new Date().toISOString()
  };
  
  // Store in localStorage
  const purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
  purchases.push(purchase);
  localStorage.setItem('purchases', JSON.stringify(purchases));
  
  // Also create a registration
  await registerForEvent(eventId, userId);
  
  return purchase;
}

export async function getUserRegistrations(userId: string): Promise<Registration[]> {
  await randomDelay();
  const registrations = JSON.parse(localStorage.getItem('registrations') || '[]');
  return registrations.filter((r: Registration) => r.userId === userId);
}

export async function getUserPurchases(userId: string): Promise<Purchase[]> {
  await randomDelay();
  const purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
  return purchases.filter((p: Purchase) => p.userId === userId);
}

export async function isUserRegistered(eventId: string, userId: string): Promise<boolean> {
  await randomDelay();
  const registrations = JSON.parse(localStorage.getItem('registrations') || '[]');
  return registrations.some((r: Registration) => r.eventId === eventId && r.userId === userId);
}

// Messages
export async function listMessages(eventId: string): Promise<Message[]> {
  await randomDelay();
  const messages = JSON.parse(localStorage.getItem('messages') || '[]');
  return messages.filter((m: Message) => m.eventId === eventId);
}

export async function postMessage(
  eventId: string, 
  userId: string, 
  userName: string,
  content: string,
  isHost = false,
  userAvatar?: string
): Promise<Message> {
  await randomDelay();
  
  const message: Message = {
    id: `msg-${Date.now()}`,
    eventId,
    userId,
    userName,
    userAvatar,
    content,
    createdAt: new Date().toISOString(),
    isHost
  };
  
  const messages = JSON.parse(localStorage.getItem('messages') || '[]');
  messages.push(message);
  localStorage.setItem('messages', JSON.stringify(messages));
  
  return message;
}

// Recently viewed
export async function addRecentlyViewed(eventId: string): Promise<void> {
  const recent = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
  const filtered = recent.filter((id: string) => id !== eventId);
  filtered.unshift(eventId);
  localStorage.setItem('recentlyViewed', JSON.stringify(filtered.slice(0, 10)));
}

export async function getRecentlyViewed(): Promise<Event[]> {
  await randomDelay();
  const recentIds = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
  const events = eventsData as Event[];
  return recentIds
    .map((id: string) => events.find(e => e.id === id))
    .filter(Boolean) as Event[];
}

// Wishlist
export async function toggleWishlist(eventId: string): Promise<boolean> {
  const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
  const index = wishlist.indexOf(eventId);
  
  if (index === -1) {
    wishlist.push(eventId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    return true;
  } else {
    wishlist.splice(index, 1);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    return false;
  }
}

export async function isInWishlist(eventId: string): Promise<boolean> {
  const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
  return wishlist.includes(eventId);
}

export async function getWishlist(): Promise<Event[]> {
  await randomDelay();
  const wishlistIds = JSON.parse(localStorage.getItem('wishlist') || '[]');
  const events = eventsData as Event[];
  return wishlistIds
    .map((id: string) => events.find(e => e.id === id))
    .filter(Boolean) as Event[];
}
