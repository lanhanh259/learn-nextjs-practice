import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";

// Gắn component App vào thẻ <div id="root"> trong index.html
const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
