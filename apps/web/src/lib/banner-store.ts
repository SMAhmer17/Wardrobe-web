import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";
import { apiFetch } from "@/lib/api";

export type Banner = {
  id: string;
  badge: string;
  heading: string;
  highlight: string;
  body: string;
  cta: string;
  href: string;
  order: number;
  /** When set, the slide shows this image only — badge/heading/body/cta are hidden. */
  image?: string;
};

type BannerState = {
  banners: Banner[];
  hasHydrated: boolean;
  fetchAll: () => Promise<void>;
  addBanner: (input: Omit<Banner, "id" | "order">) => Promise<void>;
  updateBanner: (id: string, patch: Partial<Banner>) => Promise<void>;
  deleteBanner: (id: string) => Promise<void>;
  moveBanner: (id: string, direction: "up" | "down") => Promise<void>;
};

export const useBannerStore = create<BannerState>()((set, get) => ({
  banners: [],
  hasHydrated: false,
  fetchAll: async () => {
    const banners = await apiFetch<Banner[]>("/banners");
    set({ banners, hasHydrated: true });
  },
  addBanner: async (input) => {
    const banner = await apiFetch<Banner>("/banners", {
      method: "POST",
      body: JSON.stringify(input),
    });
    set((state) => ({ banners: [...state.banners, banner] }));
  },
  updateBanner: async (id, patch) => {
    const updated = await apiFetch<Banner>(`/banners/${id}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
    set((state) => ({
      banners: state.banners.map((b) => (b.id === id ? updated : b)),
    }));
  },
  deleteBanner: async (id) => {
    await apiFetch(`/banners/${id}`, { method: "DELETE" });
    set((state) => ({
      banners: state.banners.filter((b) => b.id !== id),
    }));
  },
  moveBanner: async (id, direction) => {
    const sorted = [...get().banners].sort((a, b) => a.order - b.order);
    const index = sorted.findIndex((b) => b.id === id);
    const swapWith = direction === "up" ? index - 1 : index + 1;
    if (index === -1 || swapWith < 0 || swapWith >= sorted.length) return;

    const a = sorted[index];
    const b = sorted[swapWith];
    const [updatedA, updatedB] = await Promise.all([
      apiFetch<Banner>(`/banners/${a.id}`, {
        method: "PATCH",
        body: JSON.stringify({ order: b.order }),
      }),
      apiFetch<Banner>(`/banners/${b.id}`, {
        method: "PATCH",
        body: JSON.stringify({ order: a.order }),
      }),
    ]);
    set((state) => ({
      banners: state.banners.map((banner) => {
        if (banner.id === updatedA.id) return updatedA;
        if (banner.id === updatedB.id) return updatedB;
        return banner;
      }),
    }));
  },
}));

export function useBanners() {
  return useBannerStore(
    useShallow((state) => [...state.banners].sort((a, b) => a.order - b.order))
  );
}

export function useBannerById(id: string) {
  return useBannerStore((state) => state.banners.find((b) => b.id === id));
}
