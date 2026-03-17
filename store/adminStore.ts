import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'admin' | 'manager';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

interface AdminStore {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  hasPermission: (permission: 'orders' | 'menu' | 'content' | 'dashboard' | 'settings') => boolean;
}

// Demo users for authentication
const DEMO_USERS: { email: string; password: string; user: AdminUser }[] = [
  {
    email: 'admin@lahoreshahiqila.pk',
    password: 'admin123',
    user: {
      id: 'admin-1',
      email: 'admin@lahoreshahiqila.pk',
      name: 'Usman Malik',
      role: 'admin',
    },
  },
  {
    email: 'manager@lahoreshahiqila.pk',
    password: 'manager123',
    user: {
      id: 'manager-1',
      email: 'manager@lahoreshahiqila.pk',
      name: 'Ali Hassan',
      role: 'manager',
    },
  },
];

// Permission matrix
const PERMISSIONS: Record<UserRole, string[]> = {
  admin: ['orders', 'menu', 'content', 'dashboard', 'settings'],
  manager: ['orders', 'menu', 'dashboard'],
};

export const useAdminStore = create<AdminStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email, password) => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        const foundUser = DEMO_USERS.find(
          (u) => u.email === email && u.password === password
        );

        if (foundUser) {
          set({ user: foundUser.user, isAuthenticated: true });
          return { success: true };
        }

        return { success: false, error: 'Invalid email or password' };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      hasPermission: (permission) => {
        const { user } = get();
        if (!user) return false;
        return PERMISSIONS[user.role]?.includes(permission) ?? false;
      },
    }),
    {
      name: 'admin-auth-storage',
    }
  )
);
