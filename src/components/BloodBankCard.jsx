import { motion } from 'framer-motion';
import { Phone, Droplet, MapPin, Clock, Navigation, Shield } from 'lucide-react';

const bloodGroupColors = {
  'A+': 'bg-red-100 text-red-700 border-red-200',
  'A-': 'bg-red-50 text-red-600 border-red-200',
  'B+': 'bg-blue-100 text-blue-700 border-blue-200',
  'B-': 'bg-blue-50 text-blue-600 border-blue-200',
  'O+': 'bg-green-100 text-green-700 border-green-200',
  'O-': 'bg-green-50 text-green-600 border-green-200',
  'AB+': 'bg-purple-100 text-purple-700 border-purple-200',
  'AB-': 'bg-purple-50 text-purple-600 border-purple-200',
};

const BloodBankCard = ({ bloodBank, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.05,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/30 transition-all duration-300 hover:shadow-2xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-50/20 via-transparent to-red-100/10 rounded-3xl pointer-events-none"></div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-xl font-bold text-gray-900">{bloodBank.name}</h3>
              {bloodBank.verified && (
                <Shield className="h-4 w-4 text-emerald-500" title="Verified" />
              )}
            </div>
            <div className="flex items-center space-x-1.5 text-gray-600">
              <MapPin className="h-3.5 w-3.5" />
              <span className="text-sm">{bloodBank.location}</span>
            </div>
          </div>

          <div className="flex flex-col items-end space-y-2">
            <span className={`px-3 py-1.5 rounded-full text-sm font-bold border ${bloodBank.availableUnits > 50 ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : bloodBank.availableUnits > 20 ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-red-100 text-red-700 border-red-200'}`}>
              {bloodBank.availableUnits} units
            </span>
            <span className="text-xs text-gray-500 font-medium">{bloodBank.distance}</span>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Available Blood Groups</p>
          <div className="flex flex-wrap gap-1.5">
            {bloodBank.availableBloodGroups.map((group) => (
              <span
                key={group}
                className={`px-2 py-1 rounded-lg text-xs font-medium border ${bloodGroupColors[group]}`}
              >
                {group}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-4">
          <Clock className="h-3.5 w-3.5 text-gray-500" />
          <span className="text-sm text-gray-600">{bloodBank.hours}</span>
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ml-2 ${bloodBank.open ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${bloodBank.open ? 'bg-emerald-500' : 'bg-gray-400'}`}></span>
            {bloodBank.open ? 'Open' : 'Closed'}
          </span>
        </div>

        {bloodBank.emergencySupport && (
          <div className="absolute top-4 right-4">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="flex items-center space-x-1 px-2.5 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium"
            >
              <Droplet className="h-3 w-3" />
              <span>Emergency Support</span>
            </motion.div>
          </div>
        )}

        <div className="flex space-x-2 pt-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-white/80 border border-gray-200 text-gray-700 rounded-xl font-medium transition-all duration-200 hover:bg-white"
          >
            <Navigation className="h-4 w-4" />
            <span className="text-sm">Directions</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-red-600 text-white rounded-xl font-medium transition-all duration-200 hover:bg-red-700"
          >
            <Phone className="h-4 w-4" />
            <span className="text-sm">Contact</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default BloodBankCard;