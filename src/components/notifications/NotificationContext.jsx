import { createContext, useContext, useState } from 'react';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const dummyNotifications = [
    {
      id: '1',
      type: 'emergency',
      title: 'Urgent Blood Needed',
      message: 'O+ blood required for accident victim at City Hospital',
      time: '2 min ago',
      read: false,
    },
    {
      id: '2',
      type: 'donation-reminder',
      title: 'Donation Reminder',
      message: 'Your last donation was 56 days ago. You are eligible to donate again!',
      time: '1 hour ago',
      read: false,
    },
    {
      id: '3',
      type: 'reward',
      title: 'Reward Earned',
      message: 'You earned 50 points for your last donation',
      time: '3 hours ago',
      read: true,
    },
    {
      id: '4',
      type: 'nearby-donor',
      title: 'Nearby Donor Available',
      message: 'A donor with B+ blood is available within 5 km of your location',
      time: '5 hours ago',
      read: false,
    },
    {
      id: '5',
      type: 'blood-bank-update',
      title: 'Blood Bank Update',
      message: 'City Central Blood Bank now has plasma separation facility',
      time: 'Yesterday',
      read: true,
    },
  ];

  const [notifications, setNotifications] = useState(dummyNotifications);

  const addNotification = (notification) => {
    setNotifications((prev) => [notification, ...prev]);
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notif) => ({ ...notif, read: true }))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearAll,
        removeNotification,
        unreadCount,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};