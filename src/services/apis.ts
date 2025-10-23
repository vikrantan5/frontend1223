// Base URL for the API
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Auth Endpoints
export const authEndpoints = {
  // Customer endpoints
  CUSTOMER_SIGNUP: BASE_URL + "/auth/customer/register",
  CUSTOMER_LOGIN: BASE_URL + "/auth/customer/login",
  
  // Designer endpoints
  DESIGNER_SIGNUP: BASE_URL + "/auth/designer/register",
  DESIGNER_LOGIN: BASE_URL + "/auth/designer/login",
  
  // Mentor endpoints
  MENTOR_SIGNUP: BASE_URL + "/auth/mentor/register",
  MENTOR_LOGIN: BASE_URL + "/auth/mentor/login",
  
  // Model endpoints
  MODEL_SIGNUP: BASE_URL + "/auth/model/register",
  MODEL_LOGIN: BASE_URL + "/auth/model/login",
};


export default {
  authEndpoints,
};
