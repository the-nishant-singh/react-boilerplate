// Standard library imports
import React from "react";
import ReactDOM from "react-dom/client";

// External library imports
import { BrowserRouter } from "react-router-dom";
import { QueryParamProvider } from "use-query-params";
import { ReactRouter6Adapter } from "use-query-params/adapters/react-router-6";

// Internal module imports
import App from "./app.jsx";
import AppProviders from "./context/index.jsx";

// import { AuthProvider } from "./context/AuthContext.jsx";
// import { LoaderProvider } from "./context/LoaderContext.jsx";
// import { ToastProvider } from "./context/ToastContext.jsx";
// import LoaderComponent from "./components/LoaderComponent/LoaderComponent.jsx";

// Css imports
// import "primereact/resources/themes/lara-dark-green/theme.css";
import "./main.css";
import "./app.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryParamProvider adapter={ReactRouter6Adapter}>
        <AppProviders>
          <App />
        </AppProviders>
      </QueryParamProvider>
    </BrowserRouter>
  </React.StrictMode>
);
