import api from "./api";

// Subscription API endpoints
export const getSubscriptions = () => api.get("member/subscriptions");

export const getCurrentSubscription = () => api.get("member/subscriptions/current");

export const subscribe = (planId, paymentData) =>
  api.post("member/subscriptions", { plan_id: planId, ...paymentData });

export const cancelSubscription = (subscriptionId) =>
  api.delete(`member/subscriptions/${subscriptionId}`);

export const getSubscriptionHistory = () => api.get("member/subscriptions/history");
