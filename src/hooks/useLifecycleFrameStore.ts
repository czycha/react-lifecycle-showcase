import { create } from "zustand";

interface LifecycleFrameStore {
  isEnabled: boolean;
  toggle: () => void;
}

export const useLifecycleFrameStore = create<LifecycleFrameStore>((set) => ({
  isEnabled: false,
  toggle: () => set((state) => ({ isEnabled: !state.isEnabled })),
}));
