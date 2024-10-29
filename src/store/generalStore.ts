import { produce } from "immer";
import { create } from "zustand";
import { TButtonLoading } from "../types/general";

type TStates = {
  isButtonLoading: TButtonLoading;
  isLocationModalOpen: boolean;
};

type TActions = {
  setIsButtonLoading: (value: TButtonLoading) => void;
  setIsLocationModalOpen: (isOpen: boolean) => void;
};

export const useGeneralStore = create<TStates & TActions>()((set: any) => ({
  isButtonLoading: {} as TButtonLoading,
  isLocationModalOpen: false,

  setIsButtonLoading: (isButtonLoading: TButtonLoading) =>
    set(
      produce((state: any) => {
        state.isButtonLoading = isButtonLoading;
      })
    ),
  setIsLocationModalOpen: (isOpen: boolean) => {
    set(
      produce((state: any) => {
        state.isLocationModalOpen = isOpen;
      })
    );
  },
}));
