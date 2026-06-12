import { create } from 'zustand';
import axios from 'axios';

const getInitialTheme = () => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  }
  return 'light';
};

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://verisafe-ms-backend.onrender.com/api';

export const useStore = create((set) => ({
  theme: getInitialTheme(),
  isSandbox: false,
  sandboxToken: localStorage.getItem('sandboxToken') || null,
  
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    if (newTheme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    return { theme: newTheme };
  }),

  setTheme: (theme) => set(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    return { theme };
  }),

  enableSandbox: async () => {
    try {
      // Call backend to generate session
      const response = await axios.post(`${API_BASE_URL}/auth/sandbox`);
      if (response.data.success) {
        const token = response.data.token;
        localStorage.setItem('sandboxToken', token);
        set({ isSandbox: true, sandboxToken: token });
      }
    } catch (error) {
      console.error('Failed to enable sandbox session:', error);
      // Fallback
      set({ isSandbox: true });
    }
  }
}));
