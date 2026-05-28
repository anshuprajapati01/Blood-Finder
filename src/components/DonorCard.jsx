import { motion } from 'framer-motion';
import { Phone, Droplet, MapPin, CheckCircle2, Clock, Heart } from 'lucide-react';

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

const DonorCard = ({ donor, index }) => {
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/30 transition-all duration-300 hover:shadow-2xl"
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-50/20 via-transparent to-red-100/10 rounded-3xl pointer-events-none"></div>

      {/* Emergency Ready Badge */}
      {donor.emergencyReady && (
        <div className="absolute top-4 right-4 z-10">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            className="flex items-center space-x-1 px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium"
          >
            <Heart className="h-3 w-3 fill-amber-500" />
            <span>Emergency</span>
          </motion.div>
        </div>
      )}

      <div className="relative z-10">
        {/* Avatar and Blood Group */}
        <div className="flex items-start justify-between mb-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-white/50 shadow-lg">
              <img
                src={donor.avatar}
                alt={donor.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(donor.name)}&background=random&size=64`;
                }}
              />
            </div>
            {/* Online Status Indicator */}
            <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${donor.available ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
          </div>

          {/* Blood Group Badge */}
          <div className={`px-3 py-1.5 rounded-xl text-sm font-bold border ${bloodGroupColors[donor.bloodGroup]}`}>
            {donor.bloodGroup}
          </div>
        </div>

        {/* Donor Info */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-semibold text-dark-text">{donor.name}</h3>
            {donor.verified && (
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            )}
          </div>

          <div className="flex items-center space-x-1.5 text-dark-text/60">
            <MapPin className="h-3.5 w-3.5" />
            <span className="text-sm">{donor.location}</span>
          </div>

          <div className="flex items-center space-x-1.5 text-dark-text/60">
            <Clock className="h-3.5 w-3.5" />
            <span className="text-sm">Last donated: {formatDate(donor.lastDonated)}</span>
          </div>

          <div className="text-sm text-dark-text/50">
            Total donations: <span className="font-medium text-dark-text/70">{donor.totalDonations}</span>
          </div>
        </div>

{/* Availability Status */}
        <div className="mb-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${donor.available ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-red-600'}`}>
            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${donor.available ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
            {donor.available ? 'Available Now' : 'Unavailable'}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-white/80 border border-gray-200 text-dark-text rounded-xl font-medium transition-all duration-200 hover:bg-white"
          >
            <Phone className="h-4 w-4" />
            <span className="text-sm">Contact</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!donor.available}
            className={`flex-1 flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 ${donor.available ? 'bg-primary-red text-white hover:bg-red-600' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
          >
            <Droplet className="h-4 w-4" />
            <span className="text-sm">Request</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default DonorCard;