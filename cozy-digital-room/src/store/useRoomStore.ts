import { create } from 'zustand'

interface RoomState {
  roomLevel: number;
  roomTheme: string;
  roomWeather: 'day' | 'night' | 'rainy';
  isLampOn: boolean;
  activeItem: string | null; // e.g. 'bookshelf', 'vinyl-player', 'tv'
  isEditMode: boolean;
  setRoomLevel: (level: number) => void;
  setRoomTheme: (theme: string) => void;
  setRoomWeather: (weather: 'day' | 'night' | 'rainy') => void;
  setLampOn: (isOn: boolean) => void;
  setActiveItem: (item: string | null) => void;
  toggleEditMode: () => void;
}

export const useRoomStore = create<RoomState>((set) => ({
  roomLevel: 1,
  roomTheme: 'cozy-retro',
  roomWeather: 'night',
  isLampOn: false,
  activeItem: null,
  isEditMode: false,
  setRoomLevel: (level) => set({ roomLevel: level }),
  setRoomTheme: (theme) => set({ roomTheme: theme }),
  setRoomWeather: (weather) => set({ roomWeather: weather }),
  setLampOn: (isOn) => set({ isLampOn: isOn }),
  setActiveItem: (item) => set({ activeItem: item }),
  toggleEditMode: () => set((state) => ({ isEditMode: !state.isEditMode })),
}))
