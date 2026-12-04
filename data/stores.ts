export type Store = { name: string; address: string; phone: string };

export const FEATURED_STORES: Store[] = [
  { name: "Siam Paragon", address: "Floor 2, 991 Rama I Road, Pathum Wan, Bangkok 10330", phone: "026109550" },
  { name: "The Emporium", address: "Floor 2, 622 Sukhumvit Road, Khlong Toei, Bangkok 10110", phone: "022598652" },
  { name: "EmSphere", address: "Floor 1, 628 Sukhumvit Road, Khlong Toei, Bangkok 10110", phone: "021296301" },
  { name: "Maya Chiang Mai", address: "Floor 2, 55 Moo 5 Huay Kaew Road, Chang Phueak, Chiang Mai 50300", phone: "052081176" },
];

export const STORE_DIRECTORY_URL = "https://www.element72.co.th/locator/";

export function searchStores(term: string) {
  const needle = term.trim().toLowerCase();
  if (!needle) return FEATURED_STORES;
  return FEATURED_STORES.filter((store) =>
    `${store.name} ${store.address} ${store.phone}`.toLowerCase().includes(needle),
  );
}
