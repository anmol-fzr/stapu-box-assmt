import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface UserDetailsState {
  name: string;
  addressLine1: string;
  addressLine2: string;
  pinCode: string;
  playingStatus: string;
  favoriteSport: string;
  feedback: string;
  token: string | null;
  isAuthenticated: boolean;
  setUserDetails: (
    details: Partial<
      Omit<UserDetailsState, "setUserDetails" | "reset" | "setToken">
    >,
  ) => void;
  setToken: (token: string) => void;
  reset: () => void;
}

export const useUserStore = create<UserDetailsState>()(
  persist(
    (set) => ({
      name: "",
      addressLine1: "",
      addressLine2: "",
      pinCode: "",
      playingStatus: "",
      favoriteSport: "",
      feedback: "",
      token: null,
      isAuthenticated: false,
      setUserDetails: (details) => set((state) => ({ ...state, ...details })),
      setToken: (token) => set({ token, isAuthenticated: true }),
      reset: () =>
        set({
          name: "",
          addressLine1: "",
          addressLine2: "",
          pinCode: "",
          playingStatus: "",
          favoriteSport: "",
          feedback: "",
          token: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
