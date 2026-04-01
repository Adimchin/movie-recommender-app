import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { AuthContext } from "./context/AuthContext";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <StrictMode>
      <AuthContext>
        <App />
      </AuthContext>
    </StrictMode>
  </BrowserRouter>,
);
