import LoaderComponent from "../components/LoaderComponent/LoaderComponent";
import { AuthProvider } from "./AuthContext";
import { LoaderProvider } from "./LoaderContext";
import { ThemeProvider } from "./ThemeContext";
import { ToastProvider } from "./ToastContext";

const AppProviders = ({ children }) => (
  <LoaderProvider>
    <LoaderComponent />
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          {children}
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  </LoaderProvider>
);

export default AppProviders;
