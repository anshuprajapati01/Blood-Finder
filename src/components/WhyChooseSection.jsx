import { motion } from 'framer-motion';
import { 
  Users, 
  Zap, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  Headset 
} from 'lucide-react';
import FeatureCard from './FeatureCard';

const WhyChooseSection = () => {
  const features = [
    {
      icon: Users,
      title: "Verified Donors",
      description: "Every donor undergoes strict verification to ensure safety and reliability."
    },
    {
      icon: Zap,
      title: "Fast Emergency Response",
      description: "Get connected with nearby donors within minutes during critical situations."
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Our service is available round the clock for emergencies and regular needs."
    },
    {
      icon: ShieldCheck,
      title: "Secure & Trusted",
      description: "We prioritize your privacy with advanced security measures and trusted protocols."
    },
    {
      icon: MapPin,
      title: "Nearby Blood Search",
      description: "Find donors in your vicinity using our location-based search technology."
    },
    {
      icon: Headset,
      title: "Real-time Support",
      description: "Dedicated support team available to assist you throughout the process."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Animated Background Shapes */}
        <motion.div
          className="pointer-events-none fixed inset-0 -z-10"
          style={{ overflow: 'hidden' }}
        >
          <div className="absolute inset-0">
            <div className="absolute -top-10 -left-10 w-36 h-36 bg-red-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-28 h-28 bg-red-500/3 rounded-full blur-2xl" />
            <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-red-500/4 rounded-full blur" />
          </div>
        </motion.div>

        {/* Heading and Description */}
        <div className="text-center mb-12">
          <motion.h2
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="text-3xl font-bold text-red-600 mb-4"
          >
            Why Choose Blood Finder?
          </motion.h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Experience the difference with our premium blood donation platform designed to save lives efficiently and securely.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <FeatureCard
                Icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Statistics Row */}
        <div className="mt-16 pt-12 border-t border-gray-100">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-center">
            <div>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="block text-2xl font-bold text-red-600"
              >
                10K+
              </motion.span>
              <p className="text-sm text-gray-500">Verified Donors</p>
            </div>
            <div>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="block text-2xl font-bold text-red-600"
              >
                500+
              </motion.span>
              <p className="text-sm text-gray-500">Partner Hospitals</p>
            </div>
            <div>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="block text-2xl font-bold text-red-600"
              >
                24/7
              </motion.span>
              <p className="text-sm text-gray-500">Emergency Support</p>
            </div>
            <div>
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="block text-2xl font-bold text-red-600"
              >
                98%
              </motion.span>
              <p className="text-sm text-gray-500">Success Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;