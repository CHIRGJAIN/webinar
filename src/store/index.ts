import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserRole, Registration, Purchase } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  devPanelOpen: boolean;
  toggleDevPanel: () => void;
}

interface UserDataState {
  registrations: Registration[];
  purchases: Purchase[];
  wishlist: string[];
  recentlyViewed: string[];
  addRegistration: (registration: Registration) => void;
  addPurchase: (purchase: Purchase) => void;
  toggleWishlist: (eventId: string) => boolean;
  addRecentlyViewed: (eventId: string) => void;
  isRegistered: (eventId: string) => boolean;
  isInWishlist: (eventId: string) => boolean;
}

interface UiState {
  authDialogOpen: boolean;
  authDialogView: "login" | "signup";
  openAuthDialog: (view?: "login" | "signup") => void;
  closeAuthDialog: () => void;
  setAuthDialogView: (view: "login" | "signup") => void;
}

// Auth Store
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, _password: string) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const user: User = {
          id: `user-${Date.now()}`,
          email,
          name: email.split('@')[0],
          role: 'attendee',
          createdAt: new Date().toISOString()
        };
        
        set({ user, isAuthenticated: true });
        return true;
      },
      
      signup: async (email: string, _password: string, name: string) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const user: User = {
          id: `user-${Date.now()}`,
          email,
          name,
          role: 'attendee',
          createdAt: new Date().toISOString()
        };
        
        set({ user, isAuthenticated: true });
        return true;
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      
      switchRole: (role: UserRole) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, role } });
        }
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);

// App Store
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      devPanelOpen: false,
      
      toggleTheme: () => {
        const newTheme = get().theme === 'light' ? 'dark' : 'light';
        set({ theme: newTheme });
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
      },
      
      setTheme: (theme: 'light' | 'dark') => {
        set({ theme });
        document.documentElement.classList.toggle('dark', theme === 'dark');
      },
      
      toggleDevPanel: () => {
        set({ devPanelOpen: !get().devPanelOpen });
      }
    }),
    {
      name: 'app-storage'
    }
  )
);

// User Data Store
export const useUserDataStore = create<UserDataState>()(
  persist(
    (set, get) => ({
      registrations: [],
      purchases: [],
      wishlist: [],
      recentlyViewed: [],
      
      addRegistration: (registration: Registration) => {
        set({ registrations: [...get().registrations, registration] });
      },
      
      addPurchase: (purchase: Purchase) => {
        set({ purchases: [...get().purchases, purchase] });
      },
      
      toggleWishlist: (eventId: string) => {
        const { wishlist } = get();
        const index = wishlist.indexOf(eventId);
        
        if (index === -1) {
          set({ wishlist: [...wishlist, eventId] });
          return true;
        } else {
          set({ wishlist: wishlist.filter(id => id !== eventId) });
          return false;
        }
      },
      
      addRecentlyViewed: (eventId: string) => {
        const { recentlyViewed } = get();
        const filtered = recentlyViewed.filter(id => id !== eventId);
        set({ recentlyViewed: [eventId, ...filtered].slice(0, 10) });
      },
      
      isRegistered: (eventId: string) => {
        return get().registrations.some(r => r.eventId === eventId);
      },
      
      isInWishlist: (eventId: string) => {
        return get().wishlist.includes(eventId);
      }
    }),
    {
      name: 'user-data-storage'
    }
  )
);

// UI Store (non-persistent)
export const useUiStore = create<UiState>((set) => ({
  authDialogOpen: false,
  authDialogView: "login",
  openAuthDialog: (view = "login") => set({ authDialogOpen: true, authDialogView: view }),
  closeAuthDialog: () => set({ authDialogOpen: false }),
  setAuthDialogView: (view) => set({ authDialogView: view }),
}));
