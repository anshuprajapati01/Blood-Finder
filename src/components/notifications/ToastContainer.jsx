import { useToasts } from './ToastContext';
import Toast from './Toast';
import { motion, AnimatePresence } from 'framer-motion';

const ToastContainer = () => {
  const { toasts, removeToast } = useToasts();

  return (
    <motion.div
      className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 flex flex-col-reverse space-y-3 z-50 sm:right-4 sm:left-auto sm:-translate-x-0 sm:bottom-4"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-max"
          >
            <Toast toast={toast} onRemove={() => removeToast(toast.id)} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default ToastContainer;