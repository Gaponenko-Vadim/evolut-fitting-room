import { configureStore } from "@reduxjs/toolkit";
import avatarReducer from "./slices/avatarSlice";
// import clothingReducer from './slices/clothingSlice'
import sceneReducer from "./slices/sceneSlice";

export const store = configureStore({
  reducer: {
    avatar: avatarReducer,
    // clothing: clothingReducer,
    scene: sceneReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
