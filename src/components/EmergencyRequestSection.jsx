import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Droplet, 
  MapPin, 
  Hospital, 
  Phone, 
  AlertTriangle, 
  Clock, 
  Users, 
  Shield,
  HeartPulse,
  Zap,
  Loader2
} from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useToasts } from './notifications/ToastContext';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const urgencyLevels = ['Low', 'Medium', 'High', 'Critical'];

const EmergencyRequestSection = () => {
  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroup: '',
    hospitalName: '',
    city: '',
    contactNumber: '',
    urgency: ''
  });
  const [loading, setLoading] = useState(false);
  const { addToast } = useToasts();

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

  const pulseVariants = {
    hidden: { scale: 1 },
    visible: { 
      scale: [1, 1.05, 1], 
      transition: { 
        duration: 2, 
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };

  const glowVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: [0, 0.3, 0], 
      transition: { 
        duration: 3, 
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'emergencyRequests'), {
        patientName: formData.patientName,
        bloodGroup: formData.bloodGroup,
        hospitalName: formData.hospitalName,
        city: formData.city,
        contactNumber: formData.contactNumber,
        urgency: formData.urgency,
        createdAt: serverTimestamp(),
        status: 'active'
      });
      addToast({
        type: 'success',
        title: 'Request submitted',
        message: 'Your emergency blood request has been submitted successfully.',
      });
      setFormData({
        patientName: '',
        bloodGroup: '',
        hospitalName: '',
        city: '',
        contactNumber: '',
        urgency: ''
      });
    } catch (error) {
      addToast({
        type: 'emergency',
        title: 'Submission failed',
        message: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background emergency effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Floating emergency icons */}
        <div className="absolute top-10 left-5 -z-0">
          <motion.div 
            variants={pulseVariants}
            initial="hidden"
            animate="visible"
            className="text-red-500/20 text-6xl"
          >
            <AlertTriangle />
          </motion.div>
        </div>
        <div className="absolute bottom-10 right-5 -z-0">
          <motion.div 
            variants={pulseVariants}
            initial="hidden"
            animate="visible"
            className="text-red-400/15 text-5xl"
          >
            <Droplet />
          </motion.div>
        </div>
        <div className="absolute top-1/3 left-1/3 -z-0">
          <motion.div 
            variants={glowVariants}
            initial="hidden"
            animate="visible"
            className="text-red-300/10 text-7xl"
          >
            <HeartPulse />
          </motion.div>
        </div>
        
        {/* Background shapes with red theme */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-500/3 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-red-300/2 rounded-full blur-2xl"></div>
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
            Emergency Blood Request
          </h2>
          <p className="text-lg text-dark-text/70 max-w-2xl mx-auto">
            When every second counts, our emergency blood request system connects you with 
            immediate donors in your area. Submit an urgent request and get help fast.
          </p>
        </motion.div>

        {/* Emergency Alert Badge */}
        <motion.div
          variants={itemVariants}
          className="mb-8 flex items-center justify-center gap-2"
        >
          <AlertTriangle className="h-5 w-5 blink animate-pulse" />
          <span className="bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">
            EMERGENCY MODE ACTIVE
          </span>
        </motion.div>

        {/* Emergency Statistics Cards */}
        <motion.div
          variants={itemVariants}
          className="mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white/30 shadow-lg">
            <div className="flex items-center space-x-3 mb-3">
              <Users className="h-6 w-6 text-red-500" />
              <div>
                <p className="text-sm font-medium text-dark-text/80">Active Requests</p>
                <p className="text-2xl font-bold text-red-600">24</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white/30 shadow-lg">
            <div className="flex items-center space-x-3 mb-3">
              <Droplet className="h-6 w-6 text-red-500" />
              <div>
                <p className="text-sm font-medium text-dark-text/80">Donors Responding</p>
                <p className="text-2xl font-bold text-red-600">156</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white/30 shadow-lg">
            <div className="flex items-center space-x-3 mb-3">
              <Clock className="h-6 w-6 text-red-500" />
              <div>
                <p className="text-sm font-medium text-dark-text/80">Avg. Response Time</p>
                <p className="text-2xl font-bold text-red-600">8 min</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Emergency Request Form */}
        <motion.div
          variants={itemVariants}
          className="relative bg-white/70 backdrop-blur-xl rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-white/30"
        >
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-50/20 via-transparent to-red-100/10 rounded-3xl pointer-events-none"></div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            {/* Patient Name */}
            <div className="relative">
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                Patient Name
              </label>
              <div className="relative">
                <Droplet className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-red/60 pointer-events-none" />
                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  placeholder="Enter patient's full name"
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Blood Group */}
            <div className="relative">
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                Blood Group Required
              </label>
              <div className="relative">
                <Droplet className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-red/60 pointer-events-none" />
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="">Select blood group</option>
                  {bloodGroups.map((group) => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Hospital Name */}
            <div className="relative">
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                Hospital Name
              </label>
              <div className="relative">
                <Hospital className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-red/60 pointer-events-none" />
                <input
                  type="text"
                  name="hospitalName"
                  value={formData.hospitalName}
                  onChange={handleChange}
                  placeholder="Hospital where blood is needed"
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* City */}
            <div className="relative">
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                City
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-red/60 pointer-events-none" />
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city name"
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Contact Number */}
            <div className="relative">
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                Contact Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-red/60 pointer-events-none" />
                <input
                  type="tel"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  placeholder="Enter contact number"
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Urgency Level */}
            <div className="relative">
              <label className="block text-sm font-medium text-dark-text/80 mb-2">
                Urgency Level
              </label>
              <div className="relative">
                <AlertTriangle className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-red/60 pointer-events-none" />
                <select
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white/80 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-red/50 focus:border-primary-red transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="">Select urgency level</option>
                  {urgencyLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 group relative overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin relative z-10" />
              ) : (
                <Droplet className="h-5 w-5 relative z-10" />
              )}
              <span className="relative z-10">{loading ? 'Submitting...' : 'Submit Emergency Request'}</span>
              {!loading && (
                <HeartPulse className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-pulse text-red-300 relative z-10" />
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Emergency Hotline Card */}
        <motion.div
          variants={itemVariants}
          className="mt-8 bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/30"
        >
          <div className="flex items-start space-x-4">
            <div className="bg-red-500/10 p-3 rounded-lg">
              <Phone className="h-5 w-5 text-red-500" />
            </div>
            <div>
              <p className="font-medium text-dark-text mb-1">Emergency Hotline</p>
              <p className="text-red-600 font-bold text-xl">1-800-BLOOD-NOW</p>
              <p className="text-sm text-dark-text/60">Available 24/7 for immediate assistance</p>
            </div>
          </div>
        </motion.div>

        {/* Trust and Safety Information */}
        <motion.div
          variants={itemVariants}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center space-x-3">
              <Shield className="h-5 w-5 text-red-500" />
              <div>
                <p className="font-medium text-dark-text">Verified Donors</p>
                <p className="text-sm text-dark-text/60">All donors undergo background screening</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center space-x-3">
              <HeartPulse className="h-5 w-5 text-red-500" />
              <div>
                <p className="font-medium text-dark-text">24/7 Monitoring</p>
                <p className="text-sm text-dark-text/60">Dedicated team monitoring all requests</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center space-x-3">
              <Zap className="h-5 w-5 text-red-500" />
              <div>
                <p className="font-medium text-dark-text">Priority Routing</p>
                <p className="text-sm text-dark-text/60">Emergency requests get immediate attention</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default EmergencyRequestSection;