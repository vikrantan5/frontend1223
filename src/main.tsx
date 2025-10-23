import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./reducer/index.ts";
import App from "./App.tsx";
import "./index.css";

// ✅ Configure Redux store
const store = configureStore({
  reducer: rootReducer,
});

// ✅ Type exports (use in your app)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// ✅ Mount React app
const container = document.getElementById("root")!;
const root = createRoot(container);

root.render(
    <Provider store={store}>
      <App />
    </Provider>
);
