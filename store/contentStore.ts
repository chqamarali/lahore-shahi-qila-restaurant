import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface HeroContent {
  backgroundImage: string;
  subtitle: string;
  title1: string;
  title2: string;
  tagline: string;
  description: string;
}

export interface AboutContent {
  heroImage: string;
  heroTitle: string;
  storyTitle: string;
  storyParagraph1: string;
  storyParagraph2: string;
  storyParagraph3: string;
  founderName: string;
  founderTitle: string;
  founderImage: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  mondayThursday: string;
  fridaySunday: string;
}

export interface WebsiteContent {
  hero: HeroContent;
  about: AboutContent;
  contact: ContactInfo;
  updatedAt: string;
}

interface ContentStore {
  content: WebsiteContent;
  updateHero: (hero: Partial<HeroContent>) => void;
  updateAbout: (about: Partial<AboutContent>) => void;
  updateContact: (contact: Partial<ContactInfo>) => void;
  resetToDefaults: () => void;
}

const defaultContent: WebsiteContent = {
  hero: {
    backgroundImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop',
    subtitle: 'Authentic Pakistani Cuisine',
    title1: 'Lahore',
    title2: 'Shahi Qila',
    tagline: 'Taste the Royal Tradition of Lahore',
    description: 'Experience the grandeur of Mughal-era cuisine with our authentic Pakistani dishes, crafted with centuries-old recipes and the finest spices',
  },
  about: {
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2074&auto=format&fit=crop',
    heroTitle: 'A Legacy of Lahori Flavors',
    storyTitle: 'The Beginning',
    storyParagraph1: 'Lahore Shahi Qila Restaurant was founded in 1998 by Chef Usman Malik, a visionary culinary artist who dreamed of bringing the authentic flavors of Lahore\'s legendary food streets to a fine dining experience.',
    storyParagraph2: 'Armed with generations of culinary knowledge and a passion for perfection, Chef Usman opened the doors of Lahore Shahi Qila Restaurant, naming it after the magnificent Royal Fort.',
    storyParagraph3: 'Today, we continue his legacy, serving dishes that tell stories of emperors and their grand feasts, while embracing modern tastes and dietary preferences.',
    founderName: 'Chef Usman Malik',
    founderTitle: 'Founder & Head Chef',
    founderImage: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop',
  },
  contact: {
    address: 'MM Alam Road, Gulberg III, Lahore, Pakistan',
    phone: '+92 300 123 4567',
    email: 'info@lahoreshahiqila.pk',
    mondayThursday: '12:00 PM - 11:00 PM',
    fridaySunday: '12:00 PM - 12:00 AM',
  },
  updatedAt: new Date().toISOString(),
};

export const useContentStore = create<ContentStore>()(
  persist(
    (set) => ({
      content: defaultContent,

      updateHero: (hero) => {
        set((state) => ({
          content: {
            ...state.content,
            hero: { ...state.content.hero, ...hero },
            updatedAt: new Date().toISOString(),
          },
        }));
      },

      updateAbout: (about) => {
        set((state) => ({
          content: {
            ...state.content,
            about: { ...state.content.about, ...about },
            updatedAt: new Date().toISOString(),
          },
        }));
      },

      updateContact: (contact) => {
        set((state) => ({
          content: {
            ...state.content,
            contact: { ...state.content.contact, ...contact },
            updatedAt: new Date().toISOString(),
          },
        }));
      },

      resetToDefaults: () => {
        set({ content: defaultContent });
      },
    }),
    {
      name: 'website-content-storage',
    }
  )
);
