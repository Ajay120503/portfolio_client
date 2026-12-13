import "./App.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import App from "./App.jsx";
import { queryClient } from "./lib/queryClient";
import { AuthProvider } from "./context/AuthContext";



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <App />
        <Toaster position="top-right" toastOptions={{ style: { background: "#000", color: "#e4ff43", border: "1px solid #343810" }, iconTheme: { primary: "#e4ff43", secondary: "#000" } }} />
      </AuthProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
