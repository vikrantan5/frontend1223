import { Dispatch } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { apiConnector } from "../apiconnector";
import { authEndpoints } from "../apis";
import { setLoading, setToken, setUser, setError } from "../../slices/authSlice";

// ==============================
// 🔐 Types
// ==============================
type UserRole = "customer" | "designer" | "mentor" | "model";
type AuthType = "signup" | "login";

interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: Record<string, any>;
}

// ==============================
// 🗺️ Endpoint Mapping
// ==============================
const getAuthEndpoint = (role: UserRole, type: AuthType): string => {
  const endpointMap: Record<UserRole, Record<AuthType, string>> = {
    customer: {
      signup: authEndpoints.CUSTOMER_SIGNUP,
      login: authEndpoints.CUSTOMER_LOGIN,
    },
    designer: {
      signup: authEndpoints.DESIGNER_SIGNUP,
      login: authEndpoints.DESIGNER_LOGIN,
    },
    mentor: {
      signup: authEndpoints.MENTOR_SIGNUP,
      login: authEndpoints.MENTOR_LOGIN,
    },
    model: {
      signup: authEndpoints.MODEL_SIGNUP,
      login: authEndpoints.MODEL_LOGIN,
    },
  };

  const endpoint = endpointMap[role]?.[type];
  
  if (!endpoint) {
    throw new Error(`Invalid role (${role}) or type (${type})`);
  }

  return endpoint;
};

/**
 * Get dashboard route based on user role
 */
const getDashboardRoute = (role: UserRole): string => {
  const dashboardMap: Record<UserRole, string> = {
    customer: "/auth-test",
    designer: "/auth-test",
    mentor: "/auth-test",
    model: "/auth-test",
  };

  return dashboardMap[role] || "/auth-test";
};

/**
 * Format role name for display messages
 */
const formatRoleName = (role: UserRole): string => {
  return role.charAt(0).toUpperCase() + role.slice(1);
};

// ==============================
// 🚀 Reusable Auth Handler
// ==============================

/**
 * Generic authentication handler for signup and login
 *  role - User role (customer, designer, mentor, model)
 *  type - Auth type (signup or login)
 *  data - Request body data
 *  navigate - Optional navigation function
 */
export const handleAuthAction = (
  role: UserRole,
  type: AuthType,
  data: Record<string, any>,
  navigate?: (path: string) => void
) => {
  return async (dispatch: Dispatch) => {
    const toastId = toast.loading(
      type === "signup" 
        ? `Creating your ${formatRoleName(role)} account...`
        : `Logging in as ${formatRoleName(role)}...`
    );

    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      // Get the correct endpoint based on role and type
      const endpoint = getAuthEndpoint(role, type);
      
      console.log(`[${role.toUpperCase()} ${type.toUpperCase()} API REQUEST]`, {
        endpoint,
        data: { ...data, password: "[HIDDEN]", confirmPassword: "[HIDDEN]" },
      });

      // Make API call
      const response = await apiConnector<AuthResponse>({
        method: "POST",
        url: endpoint,
        bodyData: data,
      });

      console.log(`[${role.toUpperCase()} ${type.toUpperCase()} API RESPONSE]`, {
        success: response.success,
        message: response.message,
        hasToken: !!response.token,
        user: response.user,
      });

      // Check if response is successful
      if (!response.success) {
        throw new Error(response.message || "Authentication failed");
      }

      // Handle successful authentication
      if (response.token && response.user) {
        // Store token and user in Redux and localStorage
        dispatch(setToken(response.token));
        dispatch(setUser(response.user));

        // Show success message
        toast.success(
          response.message || 
          (type === "signup" 
            ? `${formatRoleName(role)} account created successfully!`
            : `Welcome back, ${response.user.fullName || response.user.username || "User"}!`
          ),
          { id: toastId }
        );

    //     // Navigate to dashboard if navigation function provided
        if (navigate) {
          const dashboardRoute = getDashboardRoute(role);
          console.log(`[${role.toUpperCase()} ${type.toUpperCase()}] Navigating to:`, dashboardRoute);
          setTimeout(() => navigate(dashboardRoute), 500);
        }
      } else {
        // Handle pending approval cases (e.g., designer signup)
        toast.success(
          response.message || 
          `${formatRoleName(role)} ${type} successful!`,
          { id: toastId }
        );

        // If it's a signup that requires approval, navigate to login
        if (type === "signup" && navigate && !response.token) {
          // setTimeout(() => navigate("/login"), 2000);
        }
      }
      console.log("Response returned from handleAuthAction:", response);
      return response;

    } catch (error: any) {
      // Detailed error logging
      console.error(`[${role.toUpperCase()} ${type.toUpperCase()} API ERROR]`, {
        error,
        message: error?.response?.data?.message || error?.message,
        status: error?.response?.status,
        data: error?.response?.data,
      });

      // Extract error message safely with helpful hints
      let errorMessage = 
        error?.response?.data?.message ||
        error?.message ||
        `${formatRoleName(role)} ${type} failed. Please try again.`;

      // Add helpful context for common errors
      if (error?.response?.status === 401 && type === "login") {
        errorMessage += "\n\n💡 Tip: Make sure you're using the correct email and password. If you just signed up, use the 'Use Last Signup Email & Password' button.";
      } else if (error?.response?.status === 404 && type === "login") {
        errorMessage += "\n\n💡 Tip: This email is not registered. Please sign up first!";
      }

      // Set error in Redux state
      dispatch(setError(errorMessage));

      // Show error toast
      toast.error(errorMessage, { id: toastId });

      // Return error for component-level handling if needed
      throw error;

    } finally {
      // Always dismiss toast and set loading to false
      toast.dismiss(toastId);
      dispatch(setLoading(false));
    }
  };
};

// ==============================
// 📌 Role-Specific Convenience Functions
// ==============================

/**
 * Customer Signup
 */
export const customerSignup = (
  data: Record<string, any>,
  navigate?: (path: string) => void
) => handleAuthAction("customer", "signup", data, navigate);

/**
 * Customer Login
 */
export const customerLogin = (
  data: Record<string, any>,
  navigate?: (path: string) => void
) => handleAuthAction("customer", "login", data, navigate);

/**
 * Designer Signup
 */
export const designerSignup = (
  data: Record<string, any>,
  navigate?: (path: string) => void
) => handleAuthAction("designer", "signup", data, navigate);

/**
 * Designer Login
 */
export const designerLogin = (
  data: Record<string, any>,
  navigate?: (path: string) => void
) => handleAuthAction("designer", "login", data, navigate);

/**
 * Mentor Signup
 */
export const mentorSignup = (
  data: Record<string, any>,
  navigate?: (path: string) => void
) => handleAuthAction("mentor", "signup", data, navigate);

/**
 * Mentor Login
 */
export const mentorLogin = (
  data: Record<string, any>,
  navigate?: (path: string) => void
) => handleAuthAction("mentor", "login", data, navigate);

/**
 * Model Signup
 */
export const modelSignup = (
  data: Record<string, any>,
  navigate?: (path: string) => void
) => handleAuthAction("model", "signup", data, navigate);

/**
 * Model Login
 */
export const modelLogin = (
  data: Record<string, any>,
  navigate?: (path: string) => void
) => handleAuthAction("model", "login", data, navigate);
