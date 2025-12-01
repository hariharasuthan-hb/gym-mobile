import api from "./api";

export const login = (email, password) =>
  api.post("member/login", { email, password });

export const getProfile = () => api.get("member/profile");

export const logout = () => api.post("member/logout");
