import { produce } from 'immer';
import { create } from 'zustand';

const SIDEBAR_STORAGE_KEY = 'rakonex_sidebar_collapsed';

const readInitialCollapsed = () => {
  try {
    const stored = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    return stored === null ? true : stored === 'true';
  } catch {
    return true;
  }
};

const useNavigationStore = create((set) => ({
  items: [],
  collapsed: readInitialCollapsed(),
  mobileOpened: false,
  setMobileOpened: (mobileOpened) => set(() => ({ mobileOpened })),
  closeMobile: () => set(() => ({ mobileOpened: false })),
  toggleCollapsed: () =>
    set((state) => {
      const next = !state.collapsed;
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return { collapsed: next };
    }),
  setItems: (items) => set(() => ({ items: [...items] })),
  toggle: (label) => {
    return set(produce(state => {
      state.items.forEach(item => {
        if (item.opened !== undefined) {
          if (item.label === label) {
            const index = state.items.findIndex(i => i.label === label);
            state.items[index].opened = !state.items[index].opened;
          } else {
            item.opened = false;
          }
        }
      });
    }));
  },
  active: (label, isSubItem) => {
    return set(produce(state => {
      state.items.forEach(item => {
        const hasLinks = Array.isArray(item.links);

        if (hasLinks) {
          let hasActive = false;

          item.links.forEach(subItem => {
            if (subItem.label === label && isSubItem) {
              subItem.active = true;
              hasActive = true;
            } else {
              subItem.active = false;
            }
          });

          item.active = hasActive;
          item.opened = hasActive;
        } else {
          if (item.label === label && !isSubItem) {
            item.active = true;
          } else {
            item.active = false;
          }
        }
      });
    }));
  },
}));

export default useNavigationStore;
