import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Productrouting from "./Class1/page/productrouting";
import ThemeProvider  from "./Class1/page/theme";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <Productrouting />
    </ThemeProvider>
  </StrictMode>
);