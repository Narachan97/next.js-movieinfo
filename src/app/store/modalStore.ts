import { create } from "zustand";

type ModalState = {
  movieId: any | null;
  open: (id: any) => void;
  close: () => void;
};

export const useModal = create<ModalState>((set) => ({
  movieId: null,
  open: (id) => set({ movieId: id }),
  close: () => set({ movieId: null }),
}));
