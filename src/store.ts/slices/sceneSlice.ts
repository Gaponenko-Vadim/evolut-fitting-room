import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface SceneState {
  isLoading: boolean;
  cameraPosition: [number, number, number];
  currentView: "front" | "side" | "back";
}

const initialState: SceneState = {
  isLoading: false,
  cameraPosition: [0, 0, 5],
  currentView: "front",
};

const sceneSlice = createSlice({
  name: "scene",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setCameraPosition: (
      state,
      action: PayloadAction<[number, number, number]>
    ) => {
      state.cameraPosition = action.payload;
    },
    setCurrentView: (
      state,
      action: PayloadAction<"front" | "side" | "back">
    ) => {
      state.currentView = action.payload;
    },
  },
});

export const { setLoading, setCameraPosition, setCurrentView } =
  sceneSlice.actions;
export default sceneSlice.reducer;
