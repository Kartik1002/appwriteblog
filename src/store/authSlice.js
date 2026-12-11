// ---------------------------------------------------------------------------
// store/authSlice.js
// ---------------------------------------------------------------------------
// Redux "slice" that remembers WHO is logged in, so any component can ask
//   const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
//   const userData   = useSelector((state) => state.auth.userData);
//
// To change it, dispatch one of the actions exported below:
//   dispatch(login({ userData }))   // after a successful login/signup
//   dispatch(logout())              // after logging out
// ---------------------------------------------------------------------------

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false, // nobody is logged in until App.jsx checks the session
  userData: null, // the Appwrite user object ({ $id, name, email, ... })
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  // NOTE: the key must be `reducers` (plural). The old code had `reducer`,
  // so no actions were ever created and `login`/`logout` were undefined.
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.userData = action.payload.userData;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.userData = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
