import { Bell, AlertTriangle, Clock, Gift, MapPin, Hospital } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNotifications } from './NotificationContext';

const NotificationItem = ({ notification, onRemove }) => {
  const { markAsRead } = useNotifications();

  const getIconAndColor = (type) => {
    switch (type) {
      case 'emergency':
        return { Icon: AlertTriangle, color: 'text-red-600' };
      case 'donation-reminder':
        return { Icon: Clock, color: 'text-orange-500' };
      case 'reward':
        return { Icon: Gift, color: 'text-yellow-500' };
      case 'nearby-donor':
        return { Icon: MapPin, color: 'text-green-500' };
      case 'blood-bank-update':
        return { Icon: Hospital, color: 'text-blue-500' };
      default:
        return { Icon: Bell, color: 'text-gray-500' };
    }
  };

  const { Icon, color } = getIconAndColor(notification.type);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="flex items-start p-3 rounded-border hover:bg-gray-50"
    >
      <div className="flex-shrink-0">
        <Icon className={`h-5 w-5 ${color}`} />
      </div>
      <div className="ml-3 flex-1 space-y-1">
        <div className="flex justify-between">
          <div className="text-sm font-medium text-gray-900">
            {notification.title}
          </div>
          <button
            onClick={() => markAsRead(notification.id)}
            className="p-1 rounded-full hover:bg-gray-200"
            aria-label="Mark as read"
          >
            {!notification.read && (
              <div className="h-2 w-2 rounded-full bg-red-500" />
            )}
          </button>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2">
          {notification.message}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{notification.time}</span>
          <button
            onClick={() => onRemove(notification.id)}
            className="p-1 rounded-full hover:bg-gray-200"
            aria-label="Remove notification"
          >
            <span className="sr-only">Remove</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default NotificationItem;