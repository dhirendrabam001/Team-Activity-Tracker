import { createSlice } from "@reduxjs/toolkit";

const activitySlice = createSlice({
  name: "activity",
  initialState: {
    activities: [],
  },
  reducers: {
    setActivities: (state, action) => {
      state.activities = action.payload;
    },
  },
});

export const { setActivities } = activitySlice.actions;

export default activitySlice.reducer;
