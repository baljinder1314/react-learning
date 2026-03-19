import { createSlice } from "@reduxjs/toolkit";
import { startTransition } from "react";

const cardSlice = createSlice({
  name: "card",
  initialState: {
    data: [],
  },
  reducers: {
    addIems: (state, action) => {
      state.data.push(action.payload);
    },
    removeItems: (state, action) => {
      state.data = state.data.filter((item) => item.id !== action.payload);
    },
    clearCard: (state) => {
      state.data.length = 0;
    },
  },
});

export const { addIems, removeItems, clearCard } = cardSlice.actions;

export default cardSlice.reducer;
