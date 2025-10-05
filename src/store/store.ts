import { configureStore } from "@reduxjs/toolkit";
// Or from '@reduxjs/toolkit/query/react'
import { setupListeners } from "@reduxjs/toolkit/query";
import { tariffsApi } from "@/api/tariffsApi";
import { tariffActiveSlice } from "@/store/slices/tariffActiveSlice";
import { timerSlice } from "@/store/slices/timerSlice";

export const store = configureStore({
  reducer: {
    // Add the generated reducer as a specific top-level slice
    [tariffsApi.reducerPath]: tariffsApi.reducer,
    tariff: tariffActiveSlice.reducer,
    time: timerSlice.reducer,
  },
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tariffsApi.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
// optional, but required for refetchOnFocus/refetchOnReconnect behaviors
// see `setupListeners` docs - takes an optional callback as the 2nd arg for customization
setupListeners(store.dispatch);
