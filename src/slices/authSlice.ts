import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// ==============================
// 🔐 Constants
// ==============================
const TOKEN_STORAGE_KEY = "fdm_auth_token";
const USER_STORAGE_KEY = "fdm_auth_user";
const TOKEN_EXPIRY_KEY = "fdm_token_expiry";
const TOKEN_EXPIRY_DAYS = 7;

// ==============================
// 📦 Types
// ==============================
interface AuthState {
  loading: boolean;
  token: string | null;
  user: Record<string, any> | null;
  error: string | null;
}

// ==============================
// 🛠️ Helper Functions
// ==============================

/**
 * Get token from localStorage and validate expiry
 * @returns Valid token or null if expired/missing
 */
export const getTokenFromStorage = (): string | null => {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);

    if (!token || !expiry) {
      return null;
    }

    const expiryTimestamp = parseInt(expiry, 10);
    const currentTimestamp = Date.now();

    // Check if token has expired
    if (currentTimestamp > expiryTimestamp) {
      console.log("[AUTH] Token expired, clearing storage");
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
      localStorage.removeItem(TOKEN_EXPIRY_KEY);
      return null;
    }

    return token;
  } catch (error) {
    console.error("[AUTH] Error retrieving token from storage:", error);
    return null;
  }
};

/**
 * Get user from localStorage
 * @returns User object or null if missing
 */
export const getUserFromStorage = (): Record<string, any> | null => {
  try {
    const userStr = localStorage.getItem(USER_STORAGE_KEY);
    if (!userStr) {
      return null;
    }
    return JSON.parse(userStr);
  } catch (error) {
    console.error("[AUTH] Error parsing user from storage:", error);
    return null;
  }
};

/**
 * Save token to localStorage with expiry timestamp
 * @param token - JWT token string
 */
const saveTokenToStorage = (token: string): void => {
  try {
    const expiryTimestamp = Date.now() + TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000;
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    localStorage.setItem(TOKEN_EXPIRY_KEY, expiryTimestamp.toString());
    console.log("[AUTH] Token saved with expiry:", new Date(expiryTimestamp).toLocaleString());
  } catch (error) {
    console.error("[AUTH] Error saving token to storage:", error);
  }
};

/**
 * Save user to localStorage
 * @param user - User object
 */
const saveUserToStorage = (user: Record<string, any>): void => {
  try {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    console.log("[AUTH] User saved to storage:", user.email || user.username);
  } catch (error) {
    console.error("[AUTH] Error saving user to storage:", error);
  }
};

/**
 * Clear all auth data from localStorage
 */
const clearStorage = (): void => {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_EXPIRY_KEY);
    console.log("[AUTH] Storage cleared");
  } catch (error) {
    console.error("[AUTH] Error clearing storage:", error);
  }
};

// ==============================
// 🏗️ Initial State
// ==============================
const initialState: AuthState = {
  loading: false,
  token: getTokenFromStorage(),
  user: getUserFromStorage(),
  error: null,
};

// ==============================
// 🎯 Redux Slice
// ==============================
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /**
     * Set loading state
     */
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    /**
     * Set authentication token
     * Automatically persists to localStorage with expiry
     */
    setToken: (state, action: PayloadAction<string | null>) => {
      state.token = action.payload;
      
      if (action.payload) {
        saveTokenToStorage(action.payload);
      } else {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(TOKEN_EXPIRY_KEY);
      }
    },

    /**
     * Set user data
     * Automatically persists to localStorage
     */
    setUser: (state, action: PayloadAction<Record<string, any> | null>) => {
      state.user = action.payload;
      
      if (action.payload) {
        saveUserToStorage(action.payload);
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    },

    /**
     * Set error message
     */
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    /**
     * Logout user
     * Clears all state and localStorage
     */
    logout: (state) => {
      state.loading = false;
      state.token = null;
      state.user = null;
      state.error = null;
      clearStorage();
      console.log("[AUTH] User logged out successfully");
    },
  },
});

// ==============================
// 📤 Exports
// ==============================
export const { setLoading, setToken, setUser, setError, logout } = authSlice.actions;
export default authSlice.reducer;
