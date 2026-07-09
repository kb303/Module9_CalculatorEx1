import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import CalculateProvider from "./Context/calculateContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CalculateProvider>
      <App />
    </CalculateProvider>
  </StrictMode>,
);
