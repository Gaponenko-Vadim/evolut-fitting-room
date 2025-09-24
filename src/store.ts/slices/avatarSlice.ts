import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface AvatarState {
  modelUrl: string | null;
  height: number;
  bodyType: "slim" | "average" | "athletic";
  skinColor: string;
  isLoading: boolean;
}

const initialState: AvatarState = {
  modelUrl: null,
  height: 175,
  bodyType: "average",
  skinColor: "#f0d9c5",
  isLoading: false,
};

const avatarSlice = createSlice({
  name: "avatar",
  initialState,
  reducers: {
    setModelUrl: (state, action: PayloadAction<string | null>) => {
      state.modelUrl = action.payload;
    },
    setHeight: (state, action: PayloadAction<number>) => {
      state.height = action.payload;
    },
    setBodyType: (
      state,
      action: PayloadAction<"slim" | "average" | "athletic">
    ) => {
      state.bodyType = action.payload;
    },
    setSkinColor: (state, action: PayloadAction<string>) => {
      state.skinColor = action.payload;
    },
    setAvatarLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  setModelUrl,
  setHeight,
  setBodyType,
  setSkinColor,
  setAvatarLoading,
} = avatarSlice.actions;

export default avatarSlice.reducer;
