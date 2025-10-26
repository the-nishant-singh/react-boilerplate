import React, { createContext, useContext, useRef } from "react";
import { Toast } from "primereact/toast";

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const toastRef = useRef(null);

  const showSuccess = (detail) =>
    toastRef.current?.show({ severity: "success", detail, life: 3000 });

  const showError = (detail) =>
    toastRef.current?.show({ severity: "error", detail, life: 3000 });

  // Add more as needed...

  return (
    <ToastContext.Provider value={{ showSuccess, showError }}>
      <Toast ref={toastRef} />
      {children}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
