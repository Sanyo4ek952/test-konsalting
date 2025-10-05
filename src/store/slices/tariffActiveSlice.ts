import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TariffResponse } from "@/api/tariffs";
import { tariffsApi } from "@/api/tariffsApi";

interface TariffState {
  activeTariff: TariffResponse | null;
}

const initialState: TariffState = {
  activeTariff: null,
};

export const tariffActiveSlice = createSlice({
  name: "tariffActive",
  initialState,
  reducers: {
    setActiveTariff(state, action: PayloadAction<TariffResponse>) {
      state.activeTariff = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      tariffsApi.endpoints.getTariffs.matchFulfilled,
      (state, { payload }) => {
        if (payload.length > 0) {
          state.activeTariff = payload[0];
        }
      },
    );
  },
});

export const { setActiveTariff } = tariffActiveSlice.actions;
export default tariffActiveSlice.reducer;
