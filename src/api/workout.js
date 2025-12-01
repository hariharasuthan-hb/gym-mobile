import api from "./api";

export const getWorkoutPlans = () => api.get("member/workout-plans");

export const getWorkoutPlanDetails = (id) => api.get(`member/workout-plans/${id}`);

export const uploadWorkoutVideo = (workoutId, formData) =>
  api.post(`member/workout-plans/${workoutId}/upload-video`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

export const markAttendance = (workoutId) =>
  api.post(`member/workout-plans/${workoutId}/mark-attendance`);
