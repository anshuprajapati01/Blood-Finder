import { motion } from 'framer-motion';

const FeatureCard = ({ Icon, title, description }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-white/80 backdrop-blur-lg border border-white/20 rounded-xl p-6 text-center transition-all duration-300 shadow-lg hover:shadow-xl"
    >
      <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
        <Icon className="h-6 w-6 text-red-600" />
      </div>
      <h3 className="text-lg font-semibold text-red-600 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </motion.div>
  );
};

export default FeatureCard;