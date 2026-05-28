import { createContext, useContext, useState } from 'react';

const ToastContext = createContext();

export const useToasts = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToasts must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (toast) => {
    const id = Math.random().toString(36).substr(2, 9);
    const duration = Number(toast.duration);
    const toastDuration = Number.isFinite(duration) && duration >= 0 ? duration : 3000;
    const toastWithId = { ...toast, id, duration: toastDuration };
    setToasts((prev) => [...prev, toastWithId]);
    // Auto remove after delay
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, toastDuration);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast, toasts }}>
      {children}
    </ToastContext.Provider>
  );
};