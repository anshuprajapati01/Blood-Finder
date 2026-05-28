import {
  AlertTriangle,
  CheckCircle,
  Info
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

const Toast = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onRemove]);

  const variants = {
    success: { bg: 'bg-green-50 border-l-4 border-green-500', icon: CheckCircle, color: 'text-green-600' },
    warning: { bg: 'bg-yellow-50 border-l-4 border-yellow-500', icon: AlertTriangle, color: 'text-yellow-600' },
    emergency: { bg: 'bg-red-50 border-l-4 border-red-500', icon: AlertTriangle, color: 'text-red-600' },
    info: { bg: 'bg-blue-50 border-l-4 border-blue-500', icon: Info, color: 'text-blue-600' },
  };

  const { bg, icon: Icon, color } = variants[toast.type] || variants.info;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`${bg} text-sm p-4 rounded-lg shadow-lg flex items-start space-x-3`}
    >
      <div className="flex-shrink-0">
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`h-5 w-5 ${color} flex items-center justify-center`}
        >
          <Icon />
        </motion.div>
      </div>
      <div className="flex-1">
        <div className="font-medium text-gray-900">{toast.title}</div>
        <div className="mt-1 text-gray-600">{toast.message}</div>
      </div>
      <button
        onClick={onRemove}
        className="ml-3 flex-shrink-0 p-1 rounded-full hover:bg-gray-200"
        aria-label="Dismiss"
      >
        <span className="sr-only">Dismiss</span>
      </button>
    </motion.div>
  );
};

export default Toast;