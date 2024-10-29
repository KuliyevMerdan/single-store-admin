import { produce } from "immer";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useThemeStore = create<any>()(
  persist(
    (set: any) => ({
      theme: "",
      primaryColor: "",
      active: "dark",
      defineTheme: (defined: boolean) =>
        set(
          produce((state: any) => {
            state.defined = defined;
          })
        ),
      setTheme: (theme: any) =>
        set(
          produce((state: any) => {
            state.theme = theme;
          })
        ),
      setPrimaryColor: (primaryColor: string) =>
        set(
          produce((state: any) => {
            state.primaryColor = primaryColor;
          })
        ),
      setActive: (theme: string) =>
        set(
          produce((state: any) => {
            state.active = theme;
          })
        ),
    }),
    {
      name: "themeStore",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
