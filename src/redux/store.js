import { configureStore } from "@reduxjs/toolkit";
import cardReducer from "../slices/cardSlice";
import { userApi } from "../slices/foodApiSlice";
const store = configureStore({
  reducer: {
    card: cardReducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(userApi.middleware),
});

export default store;
