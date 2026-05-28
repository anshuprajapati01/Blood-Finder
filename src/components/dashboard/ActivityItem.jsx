import { motion } from 'framer-motion';
import { Droplet, Gift } from 'lucide-react';

const ActivityItem = ({ activity }) => {
  const getIcon = () => {
    if (activity.type === 'donation') return { Icon: Droplet, color: 'text-red-600', bg: 'bg-red-50' };
    if (activity.type === 'reward') return { Icon: Gift, color: 'text-amber-600', bg: 'bg-amber-50' };
    return { Icon: Droplet, color: 'text-blue-600', bg: 'bg-blue-50' };
  };

  const { Icon, color, bg } = getIcon();

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-200"
    >
      <div className={`p-2 ${bg} rounded-lg`}>
        <Icon className={`h-5 w-5 ${color}`} />
      </div>
      <div className="flex-1">
        <p className="font-medium text-gray-900">
          {activity.type === 'donation' && `Donated ${activity.units} units at ${activity.hospital}`}
          {activity.type === 'eligibility' && activity.message}
          {activity.type === 'reward' && activity.message}
        </p>
        <p className="text-sm text-gray-500">{activity.date}</p>
      </div>
      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
        activity.status === 'completed' ? 'bg-green-50 text-green-600' :
        activity.status === 'success' ? 'bg-amber-50 text-amber-600' :
        'bg-blue-50 text-blue-600'
      }`}>
        {activity.status === 'completed' ? 'Completed' :
         activity.status === 'success' ? 'Earned' :
         'Info'}
      </div>
    </motion.div>
  );
};

export default ActivityItem;