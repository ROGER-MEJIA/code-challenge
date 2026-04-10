import "./mockApi";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { OrderSummary } from "./components/OrderSummary";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <OrderSummary userId="1" />
  </StrictMode>
);
