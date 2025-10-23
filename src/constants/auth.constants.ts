/**
 * ============================================
 * AUTHENTICATION CONSTANTS
 * ============================================
 * Centralized constants for authentication system
 * to prevent typos and ensure consistency with backend
 */

// ============================================
// USER ROLES
// ============================================
export const USER_ROLES = {
  CUSTOMER: "customer",
  DESIGNER: "designer",
  MENTOR: "mentor",
  MODEL: "model",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

// ============================================
// GENDER OPTIONS (All User Types)
// ============================================
export const GENDER_OPTIONS = {
  MALE: "Male",
  FEMALE: "Female",
  PREFERRED_NOT_TO_SAY: "Preferred not to say",
} as const;

export const GENDER_VALUES = Object.values(GENDER_OPTIONS);

export type Gender = (typeof GENDER_OPTIONS)[keyof typeof GENDER_OPTIONS];

// ============================================
// MENTOR EXPERTISE OPTIONS
// ============================================
export const MENTOR_EXPERTISE = {
  FASHION_DESIGNING: "Fashion Designing",
  ACCESSORIES: "Accessories",
  TEXTILE: "Textile",
  OTHER: "Other",
} as const;

export const MENTOR_EXPERTISE_VALUES = Object.values(MENTOR_EXPERTISE);

export type MentorExpertise = (typeof MENTOR_EXPERTISE)[keyof typeof MENTOR_EXPERTISE];

// ============================================
// MODEL CATEGORIES
// ============================================
export const MODEL_CATEGORIES = {
  FASHION: "Fashion",
  COMMERCIAL: "Commercial",
  RUNWAY: "Runway",
  FITNESS: "Fitness",
  OTHER: "Other",
} as const;

export const MODEL_CATEGORIES_VALUES = Object.values(MODEL_CATEGORIES);

export type ModelCategory = (typeof MODEL_CATEGORIES)[keyof typeof MODEL_CATEGORIES];

// ============================================
// VALIDATION CONSTRAINTS
// ============================================
export const VALIDATION_RULES = {
  PASSWORD: {
    MIN_LENGTH: 6,
    PATTERN: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
    MESSAGE: "Password must be at least 6 characters with uppercase, lowercase, number, and special character",
  },
  PORTFOLIO: {
    DESIGNER: {
      MIN: 5,
      MAX: 15,
    },
    MENTOR: {
      MIN: 15,
    },
    MODEL: {
      MIN: 1,
    },
  },
  MOBILE_NUMBER: {
    PATTERN: /^\+?([0-9]{1,4})?[-.\s]?([0-9]{6,14})$/,
    MESSAGE: "Please enter a valid mobile number (e.g., +1234567890)",
  },
  EMAIL: {
    PATTERN: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
    MESSAGE: "Please enter a valid email address",
  },
  USERNAME: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 20,
    PATTERN: /^[a-zA-Z0-9_]+$/,
    MESSAGE: "Username must be 3-20 characters, letters, numbers, and underscores only",
  },
  FULL_NAME: {
    MAX_LENGTH: 50,
  },
  BIO: {
    MAX_LENGTH: 500,
  },
  EXPERIENCE: {
    MAX_LENGTH: 500,
  },
} as const;

// ============================================
// COUNTRIES (Sample - Extend as needed)
// ============================================
export const COUNTRIES = [
  "Afghanistan",
  "Australia",
  "Bangladesh",
  "Brazil",
  "Canada",
  "China",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Italy",
  "Japan",
  "Mexico",
  "Pakistan",
  "Russia",
  "South Africa",
  "Spain",
  "United Kingdom",
  "United States",
  // Add more countries as needed
] as const;

export type Country = (typeof COUNTRIES)[number];

// ============================================
// BODY MEASUREMENT UNITS
// ============================================
export const MEASUREMENT_UNITS = {
  HEIGHT: "cm",
  WEIGHT: "kg",
  BUST: "cm",
  WAIST: "cm",
  HIPS: "cm",
} as const;

// ============================================
// TOKEN EXPIRY
// ============================================
export const TOKEN_CONFIG = {
  EXPIRY_DAYS: 7,
  STORAGE_KEY: "authToken",
  USER_STORAGE_KEY: "authUser",
  TOKEN_EXPIRY_KEY: "tokenExpiry",
} as const;

// ============================================
// API RESPONSE MESSAGES
// ============================================
export const API_MESSAGES = {
  SIGNUP_SUCCESS: "Account created successfully!",
  LOGIN_SUCCESS: "Login successful!",
  LOGOUT_SUCCESS: "Logged out successfully!",
  SESSION_EXPIRED: "Your session has expired. Please login again.",
  UNAUTHORIZED: "You are not authorized to perform this action.",
  SERVER_ERROR: "Server error. Please try again later.",
  NETWORK_ERROR: "Network error. Please check your connection.",
} as const;

// ============================================
// FORM FIELD NAMES (For validation consistency)
// ============================================
export const FORM_FIELDS = {
  FULL_NAME: "fullName",
  EMAIL: "email",
  USERNAME: "username",
  PASSWORD: "password",
  CONFIRM_PASSWORD: "confirmPassword",
  MOBILE_NO: "mobileNo",
  PHONE_NUMBER: "phoneNumber",
  GENDER: "gender",
  COUNTRY: "country",
  PORTFOLIO: "portfolio",
  BIO: "bio",
  EXPERTISE: "expertise",
  INVITATION_CODE: "invitationCode",
  BODY_MEASUREMENTS: "bodyMeasurements",
  CATEGORIES: "categories",
  EXPERIENCE: "experience",
} as const;

// ============================================
// DASHBOARD ROUTES
// ============================================
export const DASHBOARD_ROUTES = {
  CUSTOMER: "/customer/dashboard",
  DESIGNER: "/designer/dashboard",
  MENTOR: "/mentor/dashboard",
  MODEL: "/model/dashboard",
} as const;

// ============================================
// AUTH ROUTES
// ============================================
export const AUTH_ROUTES = {
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  VERIFY_EMAIL: "/verify-email",
} as const;

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get dashboard route based on user role
 */
export const getDashboardRoute = (role: UserRole): string => {
  const routeMap: Record<UserRole, string> = {
    [USER_ROLES.CUSTOMER]: DASHBOARD_ROUTES.CUSTOMER,
    [USER_ROLES.DESIGNER]: DASHBOARD_ROUTES.DESIGNER,
    [USER_ROLES.MENTOR]: DASHBOARD_ROUTES.MENTOR,
    [USER_ROLES.MODEL]: DASHBOARD_ROUTES.MODEL,
  };
  return routeMap[role] || DASHBOARD_ROUTES.CUSTOMER;
};

/**
 * Format role name for display
 */
export const formatRoleName = (role: string): string => {
  return role.charAt(0).toUpperCase() + role.slice(1);
};

/**
 * Check if value is a valid enum option
 */
export const isValidEnumValue = <T extends readonly string[]>(
  value: string,
  enumArray: T
): value is T[number] => {
  return enumArray.includes(value as T[number]);
};

/**
 * Validate gender value
 */
export const isValidGender = (gender: string): gender is Gender => {
  return GENDER_VALUES.includes(gender as Gender);
};

/**
 * Validate mentor expertise value
 */
export const isValidMentorExpertise = (expertise: string): expertise is MentorExpertise => {
  return MENTOR_EXPERTISE_VALUES.includes(expertise as MentorExpertise);
};

/**
 * Validate model category value
 */
export const isValidModelCategory = (category: string): category is ModelCategory => {
  return MODEL_CATEGORIES_VALUES.includes(category as ModelCategory);
};

// ============================================
// EXPORT ALL CONSTANTS
// ============================================
export default {
  USER_ROLES,
  GENDER_OPTIONS,
  GENDER_VALUES,
  MENTOR_EXPERTISE,
  MENTOR_EXPERTISE_VALUES,
  MODEL_CATEGORIES,
  MODEL_CATEGORIES_VALUES,
  VALIDATION_RULES,
  COUNTRIES,
  MEASUREMENT_UNITS,
  TOKEN_CONFIG,
  API_MESSAGES,
  FORM_FIELDS,
  DASHBOARD_ROUTES,
  AUTH_ROUTES,
  getDashboardRoute,
  formatRoleName,
  isValidEnumValue,
  isValidGender,
  isValidMentorExpertise,
  isValidModelCategory,
};
