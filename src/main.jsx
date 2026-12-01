import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import "./index.css";

const Router = () => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const fullPath = window.location.pathname.replace(/\/+$/, "");
  const path =
    (fullPath.startsWith(base) ? fullPath.slice(base.length) : fullPath) || "/";
  if (path === "/security-admin" || path === "/secturity-admin") {
    return <AdminDashboard />;
  }
  return <App />;
};

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}
window.scrollTo({ top: 0, left: 0, behavior: "auto" });
window.addEventListener("pageshow", () => {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
});

const hideInitialLoader = () => {
  const loader = document.getElementById("initial-loader");
  if (loader) {
    loader.classList.add("is-ready");
    window.setTimeout(() => loader.remove(), 260);
  }
};

if (document.readyState === "complete") {
  window.requestAnimationFrame(hideInitialLoader);
} else {
  window.addEventListener("load", hideInitialLoader, { once: true });
}
window.setTimeout(hideInitialLoader, 5000);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router />
  </StrictMode>
);
