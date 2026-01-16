import { create } from "zustand";


// Define a type for the ad settings
type AdSettings = {
  taboola: number;
  customAd: number;
  outbrain: number;
  revcontent: number;
  fetchAdConfig: () => void;
};

export const useAdStore = create<AdSettings>((set) => ({
  taboola: 0,
  customAd: 0,
  outbrain: 0,
  revcontent: 0,
  fetchAdConfig: () => {
    fetch("/ads-config.json")
      .then((response) => response.json())
      .then(set)
      .catch(() => {});
  },
}));
