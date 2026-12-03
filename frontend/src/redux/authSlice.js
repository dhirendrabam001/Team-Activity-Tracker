import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: null,
    status: "checking",
    error: null,
  },

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.status = "authenticated";
      state.error = null;
    },

    logout: (state) => {
      state.user = null;
      state.status = "unauthenticated";
      state.error = null;
    },

    setAuthError: (state, action) => {
      state.user = null;
      state.status = "error";
      state.error = action.payload;
    },
  },
});

export const { setUser, logout, setAuthError } = authSlice.actions;

export default authSlice.reducer;