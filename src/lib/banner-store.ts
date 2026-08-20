import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";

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

const SEED_IDS = new Set(["1", "2", "3"]);

const SEED_BANNERS: Banner[] = [
  {
    id: "1",
    badge: "New Season",
    heading: "Modern clothing,",
    highlight: "delivered.",
    body: "Thoughtfully made pieces for everyday wear — browse the new collection, no account needed.",
    cta: "Shop New Arrivals",
    href: "/category/new-arrivals",
    order: 0,
  },
  {
    id: "2",
    badge: "Limited Time",
    heading: "Up to 40% off,",
    highlight: "this week only.",
    body: "Refresh your wardrobe for less — discounts across dresses, kurtis, and more.",
    cta: "Shop the Sale",
    href: "/category/sale",
    order: 1,
  },
  {
    id: "3",
    badge: "Dressed Up",
    heading: "Made for the,",
    highlight: "occasion.",
    body: "From everyday basics to party-ready pieces — find your look for whatever's next.",
    cta: "Shop Party Wear",
    href: "/category/party",
    order: 2,
  },
];

type BannerState = {
  banners: Banner[];
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  addBanner: (input: Omit<Banner, "id" | "order">) => void;
  updateBanner: (id: string, patch: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;
  moveBanner: (id: string, direction: "up" | "down") => void;
};

export const useBannerStore = create<BannerState>()(
  persist(
    (set) => ({
      banners: SEED_BANNERS,
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),
      addBanner: (input) =>
        set((state) => ({
          banners: [
            ...state.banners,
            { ...input, id: crypto.randomUUID(), order: state.banners.length },
          ],
        })),
      updateBanner: (id, patch) =>
        set((state) => ({
          banners: state.banners.map((b) =>
            b.id === id ? { ...b, ...patch } : b
          ),
        })),
      deleteBanner: (id) =>
        set((state) => ({
          banners: state.banners.filter((b) => b.id !== id),
        })),
      moveBanner: (id, direction) =>
        set((state) => {
          const sorted = [...state.banners].sort((a, b) => a.order - b.order);
          const index = sorted.findIndex((b) => b.id === id);
          const swapWith = direction === "up" ? index - 1 : index + 1;
          if (index === -1 || swapWith < 0 || swapWith >= sorted.length) {
            return state;
          }
          const a = sorted[index];
          const b = sorted[swapWith];
          return {
            banners: state.banners.map((banner) => {
              if (banner.id === a.id) return { ...banner, order: b.order };
              if (banner.id === b.id) return { ...banner, order: a.order };
              return banner;
            }),
          };
        }),
    }),
    {
      name: "wardrobe-banners",
      skipHydration: true,
      // Bump this whenever SEED_BANNERS changes — keeps seed slides in sync
      // with the code on browsers that already have older data cached,
      // while preserving any admin-added banners (generated, non-seed ids).
      version: 1,
      migrate: (persistedState, version) => {
        const state = persistedState as BannerState;
        if (version >= 1) return state;
        const customBanners = (state?.banners ?? []).filter(
          (b) => !SEED_IDS.has(b.id)
        );
        return { ...state, banners: [...SEED_BANNERS, ...customBanners] };
      },
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export function useBanners() {
  return useBannerStore(
    useShallow((state) => [...state.banners].sort((a, b) => a.order - b.order))
  );
}

export function useBannerById(id: string) {
  return useBannerStore((state) => state.banners.find((b) => b.id === id));
}
