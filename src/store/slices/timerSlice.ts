import { createSlice } from "@reduxjs/toolkit";

interface TimerState {
  seconds: number;
  minutes: number;
  endTime: number;
}

const initialState: TimerState = {
  seconds: 0,
  minutes: 2,
  endTime: 30,
};

export const timerSlice = createSlice({
  name: "tariffActive",
  initialState,
  reducers: {
    decrementSecond(state) {
      if (state.seconds > 0) {
        state.seconds -= 1;
      } else if (state.minutes > 0) {
        state.minutes -= 1;
        state.seconds = 59;
      }
    },
  },
});

export const { decrementSecond } = timerSlice.actions;
export default timerSlice.reducer;
