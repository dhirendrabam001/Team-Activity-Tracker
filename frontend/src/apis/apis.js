const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:2000";

export const USER_API_END_POINT = `${BASE_URL}/api/auth`;
export const USER_PROFILE_API_END_POINT = `${BASE_URL}/api/user`;
export const PROJECT_API_END_POINT = `${BASE_URL}/api/projects`;
export const TASK_API_END_POINT = `${BASE_URL}/api/tasks`;
export const ACTIVITY_API_END_POINT = `${BASE_URL}/api/activity`;
