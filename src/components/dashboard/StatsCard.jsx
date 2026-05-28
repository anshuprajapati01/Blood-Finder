import { motion } from 'framer-motion';

const StatsCard = ({ label, value, icon: Icon, color, bgColor }) => (
  <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all duration-300">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 ${bgColor} rounded-xl`}>
        <Icon className={`h-6 w-6 ${color}`} />
      </div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        className={`h-10 w-10 rounded-full ${bgColor} flex items-center justify-center`}
      >
        <Icon className={`h-5 w-5 ${color}`} />
      </motion.div>
    </div>
    <div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  </div>
);

export default StatsCard;