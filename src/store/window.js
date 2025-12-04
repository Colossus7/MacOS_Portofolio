import { INITIAL_Z_INDEX, WINDOW_CONFIG } from '#constants';
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

const useWindowStore = create(
    immer((set) => ({
    windows: WINDOW_CONFIG,
    nextZIndex: INITIAL_Z_INDEX + 1,
    openWindow: (windowKey, data=null) => set((state) => {
        if (!state.windows[windowKey]) return;
        const win = state.windows[windowKey];
        win.isOpen = true;
        win.zIndex = state.nextZIndex;
        win.data = data ?? win.data;
        state.nextZIndex++;
    }),    closeWindow: (windowKey) => set((state) => {
        if (!state.windows[windowKey]) return state;
        state.windows[windowKey].isOpen = false;
        state.windows[windowKey].zIndex = INITIAL_Z_INDEX;
        state.windows[windowKey].data = null;
    }),
    focusWindow: (windowKey) => set((state) => {
       if (!state.windows[windowKey]) return;
        state.windows[windowKey].zIndex = state.nextZIndex;
        state.nextZIndex++;
    }),
    minimizeWindow: (windowKey) => set((state) => {
        if (!state.windows[windowKey]) return state;
        state.windows[windowKey].isMinimized = true;
    }),
    maximizeWindow: (windowKey) => set((state) => {
        if (!state.windows[windowKey]) return state;
        state.windows[windowKey].isMaximized = !state.windows[windowKey].isMaximized;
    }),
    })
));

export default useWindowStore;