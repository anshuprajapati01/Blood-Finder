import { useNotifications } from './NotificationContext';
import NotificationItem from './NotificationItem';
import { motion } from 'framer-motion';

const NotificationDropdown = ({ notifications }) => {
  const { markAllAsRead, clearAll, removeNotification } = useNotifications();

  return (
    <motion.div
      className="divide-y divide-gray-100"
    >
      <div className="px-4 py-3">
        <p className="text-sm font-medium text-gray-700">
          Notifications ({notifications.length})
        </p>
      </div>

      <div className="py-3">
        {notifications.length === 0 ? (
          <p className="text-center text-sm text-gray-500 px-4">
            No notifications
          </p>
        ) : (
          <motion.ul
            className="space-y-2"
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
          >
            {notifications.map((notification) => (
              <motion.li
                key={notification.id}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -10, opacity: 0 }}
              >
                <NotificationItem
                  notification={notification}
                  onRemove={() => removeNotification(notification.id)}
                />
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>

      <div className="px-4 py-3 text-sm">
        <button
          onClick={markAllAsRead}
          className="w-full flex items-center justify-center px-3 py-2 mb-2 text-sm font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-md"
        >
          Mark all as read
        </button>
        <button
          onClick={clearAll}
          className="w-full flex items-center justify-center px-3 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md"
        >
          Clear all
        </button>
      </div>
    </motion.div>
  );
};

export default NotificationDropdown;