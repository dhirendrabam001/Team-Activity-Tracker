import { createSlice } from "@reduxjs/toolkit";

const projectSlice = createSlice({
  name: "projects",
  initialState: {
    projects: [],
  },
  reducers: {
    setProjects: (state, action) => {
      state.projects = action.payload;
    },
    addProject: (state, action) => {
      state.projects.unshift(action.payload);
    },
    updateProject: (state, action) => {
      const updatedProject = action.payload;
      const projectIndex = state.projects.findIndex(
        (project) => project._id === updatedProject._id,
      );

      if (projectIndex !== -1) {
        state.projects[projectIndex] = updatedProject;
      }
    },
    removeProject: (state, action) => {
      state.projects = state.projects.filter(
        (project) => project._id !== action.payload,
      );
    },
  },
});

export const {
  setProjects,
  addProject,
  updateProject,
  removeProject,
} = projectSlice.actions;

export default projectSlice.reducer;
