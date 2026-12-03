import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import projectSlice from "./projectSlice";
import taskSlice from "./taskSlice";
import activitySlice from "./activitySlice";

const store = configureStore({
  reducer: {
    auth: authSlice,
    projects: projectSlice,
    tasks: taskSlice,
    activity: activitySlice,
  },
});

export default store;
