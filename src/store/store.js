// ---------------------------------------------------------------------------
// store/store.js
// ---------------------------------------------------------------------------
// The single Redux store of the app. Add new slices to `reducer` below.
// ---------------------------------------------------------------------------

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice.js";

const store = configureStore({
  reducer: {
    auth: authReducer, // available as `state.auth`
  },
});

export default store;
