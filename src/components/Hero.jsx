import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';

const Hero = () => {
  const bloodGroups = ['A+', 'B+', 'O+', 'AB+'];

  return (
    <section className="relative bg-gradient-to-r from-primary-red/50 to-primary-red/100 min-h-[90vh] flex items-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-red-300/20 animate-[gradientShift_15s_ease_infinite]"></div>
        <div className="absolute inset-0 bg-[url('/assets/blood-cells.png')] bg-cover opacity-5"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start lg:items-center">
          {/* Content Column */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="space-y-6"
          >
            <h1 className="text-4xl font-bold text-dark-text lg:text-5xl">
              Donate Blood, Save Lives
            </h1>
            <p className="text-lg text-dark-text/80 max-w-xl">
              Connecting donors with patients in need quickly and efficiently. 
              Find life-saving blood donations when seconds count.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center px-6 py-3 bg-primary-red text-white rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Find Donor
                <Droplet className="ml-2 h-4 w-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center px-6 py-3 border border-primary-red text-primary-red bg-white rounded-lg font-medium transition-all duration-200 hover:bg-primary-red/50"
              >
                Become Donor
                <Droplet className="ml-2 h-4 w-4 text-primary-red" />
              </motion.button>
            </div>
            
            {/* Floating blood group badges */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex flex-wrap gap-3 mt-4"
            >
{bloodGroups.map((group) => (
                <motion.div
                  key={group}
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ y: -2 }}
                  className="flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-xl border border-primary-red/20 text-dark-text/90 text-sm font-medium shadow-lg transition-all duration-300"
                >
                  <Droplet className="h-3 w-3 text-primary-red" />
                  <span>{group}</span>
                </motion.div>
              ))}
</motion.div>
            </motion.div>

            {/* Image Column */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative"
          >
            {/* Placeholder for healthcare illustration */}
            <div className="w-full h-[400px] lg:h-[500px] bg-gradient-to-br from-primary-red/5 to-primary-red/10 rounded-2xl overflow-hidden shadow-2xl relative">
              {/* Abstract healthcare illustration using shapes */}
              <div className="absolute inset-0">
<svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path
                      d="M0,30 Q25,10 50,30 T100,30 L100,100 L0,100 Z"
                      fill="url(#illustrationGradient)"
                    />
                    <defs>
                      <linearGradient id="illustrationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#EF4444" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#EF4444" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                  </svg>
              </div>
              
              {/* Floating droplets animation */}
              <div className="absolute inset-0 pointer-events-none">
                <motion.div
                  className="absolute -top-5 left-10"
                  style={{ width: '20px', height: '20px' }}
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <Droplet className="h-5 w-5 text-red-400/50" />
                </motion.div>
                
                <motion.div
                  className="absolute bottom-10 right-20"
                  style={{ width: '15px', height: '15px' }}
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                >
                  <Droplet className="h-4 w-4 text-red-400/50" />
                </motion.div>
                
                <motion.div
                  className="absolute top-1/2 left-1/2"
                  style={{ width: '25px', height: '25px' }}
                  initial={{ rotate: 0 }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                >
                  <Droplet className="h-6 w-6 text-red-400/30" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Emergency blood request highlight card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 lg:mt-0 lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:flex lg:justify-center lg:px-8"
        >
          <div className="w-full lg:w-3/4 bg-white/80 backdrop-blur-lg rounded-2xl p-6 lg:p-8 shadow-2xl border border-primary-red/20">
            <div className="flex items-start space-x-4">
              <Droplet className="h-5 w-5 text-primary-red mt-0.5" />
              <div>
                <h3 className="font-semibold text-dark-text flex items-center">
                  Emergency Blood Request
                </h3>
                <p className="mt-2 text-dark-text/70">
                  O+ needed urgently at City General Hospital. 
                  <span className="font-medium">Contact now to save a life.</span>
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-primary-red text-white rounded-lg font-medium text-sm transition-all duration-200 hover:bg-primary-red/90"
              >
                Respond Now
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Animated statistics section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 lg:mt-0 lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:flex lg:justify-center lg:px-8"
        >
          <div className="w-full lg:w-3/4 grid lg:grid-cols-3 gap-4 lg:gap-6">
            {/* Stat 1: Donors Connected */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/80 backdrop-blur-lg rounded-xl p-5 lg:p-6 border border-primary-red/10 shadow-lg"
            >
              <div className="flex items-center space-x-3 mb-3">
                <Droplet className="h-5 w-5 text-primary-red" />
                <h3 className="text-lg font-semibold text-dark-text">Donors Connected</h3>
              </div>
              <p className="text-3xl font-bold text-primary-red">12,450+</p>
              <p className="text-sm text-dark-text/60 mt-1">Active donors in network</p>
            </motion.div>
            
            {/* Stat 2: Lives Saved */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/80 backdrop-blur-lg rounded-xl p-5 lg:p-6 border border-primary-red/10 shadow-lg"
            >
              <div className="flex items-center space-x-3 mb-3">
                <Droplet className="h-5 w-5 text-primary-red" />
                <h3 className="text-lg font-semibold text-dark-text">Lives Saved</h3>
              </div>
              <p className="text-3xl font-bold text-primary-red">8,920+</p>
              <p className="text-sm text-dark-text/60 mt-1">Lives impacted through donations</p>
            </motion.div>
            
            {/* Stat 3: Active Blood Banks */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/80 backdrop-blur-lg rounded-xl p-5 lg:p-6 border border-primary-red/10 shadow-lg"
            >
              <div className="flex items-center space-x-3 mb-3">
                <Droplet className="h-5 w-5 text-primary-red" />
                <h3 className="text-lg font-semibold text-dark-text">Active Blood Banks</h3>
              </div>
              <p className="text-3xl font-bold text-primary-red">156+</p>
              <p className="text-sm text-dark-text/60 mt-1">Partnered blood banks nationwide</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;