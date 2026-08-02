import { defineStore } from 'pinia';

const STORAGE_KEY = 'autofinance:favorites';

const readFromStorage = (): string[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    ids: readFromStorage() as string[],
  }),
  getters: {
    count: (state) => state.ids.length,
    isFavorite: (state) => (id: string) => state.ids.includes(id),
  },
  actions: {
    toggle(id: string) {
      const index = this.ids.indexOf(id);
      if (index >= 0) {
        this.ids.splice(index, 1);
      } else {
        this.ids.push(id);
      }
      this.persist();
    },
    persist() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.ids));
      } catch {
        // localStorage indisponível (modo privado, etc.) — falha silenciosa
      }
    },
  },
});
