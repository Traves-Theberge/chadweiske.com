import { createStore } from 'zustand/vanilla';

export type StageModeId = 'live' | 'studio' | 'audio-tech' | 'epk';

export interface StageState {
  scrollProgress: number;
  scrollVelocity: number;
  mode: StageModeId;
  paused3D: boolean;
  audioEnabled: boolean;
  audioEnergy: number;
  setScroll: (progress: number, velocity: number) => void;
  setMode: (mode: StageModeId) => void;
  setPaused3D: (paused: boolean) => void;
  togglePaused3D: () => void;
  setAudioEnabled: (enabled: boolean) => void;
  setAudioEnergy: (energy: number) => void;
}

export const useStageStore = createStore<StageState>((set) => ({
  scrollProgress: 0,
  scrollVelocity: 0,
  mode: 'live',
  paused3D: false,
  audioEnabled: false,
  audioEnergy: 0,
  setScroll: (scrollProgress, scrollVelocity) =>
    set({ scrollProgress, scrollVelocity }),
  setMode: (mode) => set({ mode }),
  setPaused3D: (paused3D) => set({ paused3D }),
  togglePaused3D: () => set((s) => ({ paused3D: !s.paused3D })),
  setAudioEnabled: (audioEnabled) => set({ audioEnabled }),
  setAudioEnergy: (audioEnergy) => set({ audioEnergy }),
}));
