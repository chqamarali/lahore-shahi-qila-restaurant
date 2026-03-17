import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import menuData from '@/data/menu.json';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  featured?: boolean;
  available?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  items: MenuItem[];
}

interface MenuStore {
  categories: MenuCategory[];
  isInitialized: boolean;

  // Category operations
  addCategory: (category: Omit<MenuCategory, 'items'>) => void;
  updateCategory: (categoryId: string, data: Partial<Omit<MenuCategory, 'items'>>) => void;
  deleteCategory: (categoryId: string) => void;

  // Item operations
  addItem: (categoryId: string, item: Omit<MenuItem, 'id'>) => void;
  updateItem: (categoryId: string, itemId: string, data: Partial<MenuItem>) => void;
  deleteItem: (categoryId: string, itemId: string) => void;
  toggleItemAvailability: (categoryId: string, itemId: string) => void;
  toggleItemFeatured: (categoryId: string, itemId: string) => void;

  // Utility
  getItem: (itemId: string) => { item: MenuItem; category: MenuCategory } | null;
  getAllItems: () => (MenuItem & { categoryId: string; categoryName: string })[];
  resetToDefaults: () => void;
  initializeFromJson: () => void;
}

const generateId = () => `item-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

export const useMenuStore = create<MenuStore>()(
  persist(
    (set, get) => ({
      categories: [],
      isInitialized: false,

      initializeFromJson: () => {
        const { isInitialized } = get();
        if (!isInitialized) {
          set({
            categories: menuData.categories.map((cat) => ({
              ...cat,
              items: cat.items.map((item) => ({
                ...item,
                available: true,
              })),
            })),
            isInitialized: true,
          });
        }
      },

      addCategory: (category) => {
        set((state) => ({
          categories: [
            ...state.categories,
            { ...category, items: [] },
          ],
        }));
      },

      updateCategory: (categoryId, data) => {
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId ? { ...cat, ...data } : cat
          ),
        }));
      },

      deleteCategory: (categoryId) => {
        set((state) => ({
          categories: state.categories.filter((cat) => cat.id !== categoryId),
        }));
      },

      addItem: (categoryId, item) => {
        const newItem: MenuItem = {
          ...item,
          id: generateId(),
          available: true,
        };

        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? { ...cat, items: [...cat.items, newItem] }
              : cat
          ),
        }));
      },

      updateItem: (categoryId, itemId, data) => {
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  items: cat.items.map((item) =>
                    item.id === itemId ? { ...item, ...data } : item
                  ),
                }
              : cat
          ),
        }));
      },

      deleteItem: (categoryId, itemId) => {
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? { ...cat, items: cat.items.filter((item) => item.id !== itemId) }
              : cat
          ),
        }));
      },

      toggleItemAvailability: (categoryId, itemId) => {
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  items: cat.items.map((item) =>
                    item.id === itemId
                      ? { ...item, available: !item.available }
                      : item
                  ),
                }
              : cat
          ),
        }));
      },

      toggleItemFeatured: (categoryId, itemId) => {
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  items: cat.items.map((item) =>
                    item.id === itemId
                      ? { ...item, featured: !item.featured }
                      : item
                  ),
                }
              : cat
          ),
        }));
      },

      getItem: (itemId) => {
        const { categories } = get();
        for (const category of categories) {
          const item = category.items.find((i) => i.id === itemId);
          if (item) {
            return { item, category };
          }
        }
        return null;
      },

      getAllItems: () => {
        const { categories } = get();
        return categories.flatMap((cat) =>
          cat.items.map((item) => ({
            ...item,
            categoryId: cat.id,
            categoryName: cat.name,
          }))
        );
      },

      resetToDefaults: () => {
        set({
          categories: menuData.categories.map((cat) => ({
            ...cat,
            items: cat.items.map((item) => ({
              ...item,
              available: true,
            })),
          })),
        });
      },
    }),
    {
      name: 'menu-storage',
    }
  )
);
