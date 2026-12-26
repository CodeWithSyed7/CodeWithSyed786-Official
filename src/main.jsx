import { Component, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { initAnalytics } from "./lib/analytics";
import "./styles.css";
import "./portfolio-fix.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root was not found in index.html.");
}

class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) {
      return (
        <main style={{ padding: 32, fontFamily: "system-ui", color: "#F5F7FC", background: "#070B14", minHeight: "100vh" }}>
          <h1>Something went wrong</h1>
          <p>Please refresh the page. If it keeps happening, message me on WhatsApp: +92 341 6130231.</p>
        </main>
      );
    }
    return this.props.children;
  }
}

// No-op unless cookie consent was already accepted on a previous visit.
initAnalytics();

createRoot(rootElement).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
