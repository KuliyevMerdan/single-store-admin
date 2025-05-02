import { create } from "zustand";
import { produce } from "immer";
import { loginUser } from "../api/authApi";
import { TUser } from "../types/user";
import WebApp from "mk-start-sdk";
import { TItem } from "../types/general";
import { createJSONStorage, persist } from "zustand/middleware";

type TStates = {
  userCredentials: TItem<TUser>;
  user: any;
};
type TActions = {
  fetchUserCredentials: () => void;
  setUser: (data: TUser) => void;
};

const handleLangValue = () => {
  const lang = WebApp?.initDataUnsafe?.user?.language_code;
  return lang && ["tk", "en", "ru"]?.includes(lang) ? lang : "tk";
};

export const useUserStore = create<TStates & TActions>()(
  persist(
    (set) => ({
      userCredentials: {
        data: {
          userId: 0,
          username: "",
          name: "",
          accessToken: "",
          isModerator: false,
        },
        isLoading: true,
        isError: false,
      },
      user: {
        ...WebApp?.initDataUnsafe?.user,
        language_code: handleLangValue(),
      },
      setUser: (data: TUser) =>
        set(
          produce((state: TStates) => {
            state.user = data;
          })
        ),

      fetchUserCredentials: () => {
        loginUser().then((data) => {
          if (data !== "error") {
            set(
              produce((state: TStates) => {
                state.userCredentials = {
                  data,
                  isLoading: false,
                  isError: false,
                };
              })
            );
          } else {
            set(
              produce((state: TStates) => {
                state.userCredentials = {
                  data: { userId: 0, username: "", name: "", accessToken: "", isModerator: false },
                  isLoading: false,
                  isError: true,
                };
              })
            );
          }
        });
      },
    }),
    {
      name: "userStore",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
