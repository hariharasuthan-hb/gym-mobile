import api from "./api";

export const getDietPlans = () => api.get("member/diet-plans");

export const getDietPlanDetails = (id) => api.get(`member/diet-plans/${id}`);
