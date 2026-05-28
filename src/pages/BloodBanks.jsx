import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, MapPin, Droplet, Shield, Heart } from 'lucide-react';
import BloodBankCard from '../components/BloodBankCard';
import bloodBanksData from '../data/bloodBanks.json';

const bloodGroups = ['All', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const availabilityOptions = ['All', 'Available', 'Low Stock', 'Emergency Support'];

const BloodBanks = () => {
  const [bloodBanks, setBloodBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchCity, setSearchCity] = useState('');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');

  useEffect(() => {
    setTimeout(() => {
      setBloodBanks(bloodBanksData);
      setLoading(false);
    }, 800);
  }, []);

  const filteredBloodBanks = bloodBanks.filter((bank) => {
    const matchesCity = searchCity === '' || bank.city.toLowerCase().includes(searchCity.toLowerCase());
    const matchesBloodGroup = selectedBloodGroup === 'All' || bank.availableBloodGroups.includes(selectedBloodGroup);
    const matchesAvailability =
      selectedAvailability === 'All' ||
      (selectedAvailability === 'Available' && bank.open) ||
      (selectedAvailability === 'Low Stock' && bank.availableUnits <= 30) ||
      (selectedAvailability === 'Emergency Support' && bank.emergencySupport);
    return matchesCity && matchesBloodGroup && matchesAvailability;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50/30 via-white to-red-100/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-300/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nearby Blood Banks
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find verified blood banks near you with real-time availability and emergency support information.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/30 mb-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Enter city name..."
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500/30 outline-none transition-all"
              />
            </div>

            <div className="relative">
              <Droplet className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedBloodGroup}
                onChange={(e) => setSelectedBloodGroup(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500/30 outline-none transition-all appearance-none cursor-pointer"
              >
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group === 'All' ? 'All Blood Groups' : group}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedAvailability}
                onChange={(e) => setSelectedAvailability(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500/30 outline-none transition-all appearance-none cursor-pointer"
              >
                {availabilityOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Shield className="h-4 w-4 text-emerald-500" />
                <span>Verified Blood Banks</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="h-4 w-4 text-red-500" />
                <span>Emergency Support Available</span>
              </div>
            </div>
            <span className="text-sm font-medium text-gray-700">
              {filteredBloodBanks.length} results found
            </span>
          </div>
        </motion.div>

        <AnimatePresence>
          {loading ? (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                  className="bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/30 overflow-hidden"
                >
                  <div className="animate-pulse">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="h-6 bg-gray-200 rounded w-32 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-24"></div>
                      </div>
                      <div className="h-8 bg-gray-200 rounded w-16"></div>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
                    <div className="flex gap-2 mb-4">
                      <div className="h-5 bg-gray-200 rounded w-8"></div>
                      <div className="h-5 bg-gray-200 rounded w-8"></div>
                      <div className="h-5 bg-gray-200 rounded w-8"></div>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-20 mb-4"></div>
                    <div className="flex space-x-2">
                      <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
                      <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : filteredBloodBanks.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredBloodBanks.map((bank, index) => (
                <BloodBankCard key={bank.id} bloodBank={bank} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-red-100/50 rounded-full flex items-center justify-center">
                <Droplet className="h-12 w-12 text-red-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No Blood Banks Found</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                We couldn't find any blood banks matching your criteria. Try adjusting your search filters.
              </p>
              <button
                onClick={() => {
                  setSearchCity('');
                  setSelectedBloodGroup('All');
                  setSelectedAvailability('All');
                }}
                className="px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BloodBanks;