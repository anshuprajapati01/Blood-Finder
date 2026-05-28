import { motion } from 'framer-motion';
import { Droplet, MapPin, Hospital, Search, Shield, Zap, HeartPulse } from 'lucide-react';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

const FindDonorSearch = ({ bloodGroup, setBloodGroup, city, setCity, hospital, setHospital }) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-red-300/5 rounded-full blur-2xl"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto"
      >
        {/* Section heading */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-text mb-4">
            Find Blood Donors Near You
          </h2>
          <p className="text-lg text-dark-text/70 max-w-2xl mx-auto">
            Search for compatible blood donors in your area quickly and securely
          </p>
        </motion.div>

        {/* Search container with glassmorphism */}
        <motion.div
          variants={itemVariants}
          className="relative bg-white/70 backdrop-blur-xl rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-white/30"
        >
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-50/30 via-transparent to-red-100/20 rounded-3xl pointer-events-none"></div>

          {/* Search form */}
          <div className="relative z-10 space-y-6">
            {/* Blood group dropdown and inputs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Blood Group Select */}
              <div className="relative">
                <label className="block text-sm font-medium text-dark-text/80 mb-2">
                  Blood Group
                </label>
                <div className="relative">
                  <Droplet className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-red/60 pointer-events-none" />
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 appearance-none cursor-pointer"
                  >
                    <option value="">Select blood group</option>
                    {bloodGroups.map((group) => (
                      <option key={group} value={group}>{group}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* City Input */}
              <div className="relative">
                <label className="block text-sm font-medium text-dark-text/80 mb-2">
                  City
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-red/60 pointer-events-none" />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter city name"
                    className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Hospital Input */}
              <div className="relative">
                <label className="block text-sm font-medium text-dark-text/80 mb-2">
                  Hospital
                </label>
                <div className="relative">
                  <Hospital className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-red/60 pointer-events-none" />
                  <input
                    type="text"
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    placeholder="Hospital or location"
                    className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 placeholder:text-gray-400"
                  />
                </div>
              </div>
            </div>

            {/* Search Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full md:w-auto mx-auto md:mx-0 px-8 py-3.5 bg-primary-red text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Search className="h-5 w-5 relative z-10" />
              <span className="relative z-10">Search Donors</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Blood Group Quick Select Cards */}
        <motion.div
          variants={itemVariants}
          className="mt-10 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 sm:gap-4"
        >
          {bloodGroups.map((group) => (
            <motion.button
              key={group}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setBloodGroup(group)}
              className={`
                relative py-4 px-2 rounded-2xl font-bold text-sm transition-all duration-300
                ${bloodGroup === group
                  ? 'bg-primary-red text-white shadow-lg'
                  : 'bg-white/60 text-dark-text hover:bg-white hover:shadow-md'
                }
                backdrop-blur-sm border border-white/30
              `}
            >
              <span className="relative z-10">{group}</span>
              {bloodGroup === group && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl"
                />
              )}
              <Droplet
                className={`
                  absolute top-1 right-1 h-3 w-3
                  ${bloodGroup === group ? 'text-white/40' : 'text-primary-red/30'}
                `}
              />
            </motion.button>
          ))}
        </motion.div>

        {/* Emergency note */}
        <motion.div
          variants={itemVariants}
          className="mt-8 text-center"
        >
          <p className="text-sm text-dark-text/70 flex items-center justify-center space-x-2">
            <Zap className="h-4 w-4 text-amber-500" />
            <span>Emergency blood requests are prioritized instantly.</span>
          </p>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8"
        >
          {[
            { icon: Shield, label: 'Verified Donors', color: 'text-emerald-500' },
            { icon: Zap, label: 'Fast Response', color: 'text-amber-500' },
            { icon: HeartPulse, label: '24/7 Support', color: 'text-primary-red' }
          ].map((badge) => (
            <motion.div
              key={badge.label}
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-white/30"
            >
              <badge.icon className={`h-4 w-4 ${badge.color}`} />
              <span className="text-sm font-medium text-dark-text/80">{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FindDonorSearch;