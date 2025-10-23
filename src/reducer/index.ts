import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice";

const rootReducer = combineReducers({
  auth: authReducer,
});

export default rootReducer;

// ✅ RootState type (helps with useSelector and type inference)
export type RootState = ReturnType<typeof rootReducer>;
