import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { AuthContext } from "./context/AuthContext";
import { LoadingContext } from "./context/loadingContext";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <StrictMode>
      <LoadingContext>
      <AuthContext>
        <App />
      </AuthContext>
      </LoadingContext>
    </StrictMode>
  </BrowserRouter>,
);
