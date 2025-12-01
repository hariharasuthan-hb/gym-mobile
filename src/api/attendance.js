import api from "./api";

export const checkIn = () => api.post("member/check-in");

export const checkOut = () => api.post("member/check-out");
