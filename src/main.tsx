import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { applyTrackingQueryFlag } from "./lib/analytics";

// Read ?notrack / ?track before anything is recorded
applyTrackingQueryFlag();

createRoot(document.getElementById("root")!).render(<App />);
