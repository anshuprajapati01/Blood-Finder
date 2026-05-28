import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { 
  Droplet, 
  Mail,
  Phone,
  MapPin,
  Shield,
  Clock,
  Heart,
  Send
} from 'lucide-react';

const SocialIcon = ({ type }) => {
  const icons = {
    Instagram: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
    LinkedIn: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6h7v4z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    Twitter: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
    GitHub: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599-.552 1.433-1.724 1.433-3.627v-2.37c-3.066.075-3.88-1.677-3.88-1.677-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.305-5.547-1.334-5.547-5.931 0-1.311.469-2.382 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.48 11.48 0 013-.404c1.019.005 2.041.138 3 .404 2.291-1.552.297-1.23.297-1.23.653 1.653.242 2.874.118 3.176.77.839 1.235 1.91.135 3.221.993-1.235.304-1.839.921-3.492.997-1.235.304-.839-1.237-2.492-.997-3.297-1.23-.476-.839-.476-1.91-.186-3.176-.77-.297-.242-2.874-.118-3.176-.465.993-.839 2.071-1.235 3.221h.993s3.07-1.574 3.297-1.23-.476.839-.476 1.91.186 3.176-.77.297-.242-2.874-.118-3.176-.465.993-.839 2.071-.186 3.221v.093c-.301 1.32-.839 2.492-1.845 3.492-1.006-1.246-1.53-2.807-1.53-4.5 0-1.32.301-2.492.993-3.492-1.246.839-2.492 1.235-3.176.555-.555.555-.993 1.235-1.246 2.071-.301 1.006-.555 2.071-.555 3.176 0 1.235.301 2.376.993 3.492.839 1.246 2.071 2.071 3.492 2.071h.993c1.235 0 2.376-.555 3.297-1.23-.476.839-.476 1.91-.186 3.176.301-1.006.555-2.071.555-3.176 0-1.235-.301-2.376-.993-3.492-.839-1.246-2.071-2.071-3.176-2.071z" />
      </svg>
    ),
  };

  return icons[type] || null;
};

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Find Donor', path: '/find-donor' },
    { name: 'Donate Blood', path: '/donate-blood' },
    { name: 'Blood Banks', path: '/blood-banks' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const trustBadges = [
    { icon: Shield, label: 'Verified Platform' },
    { icon: Heart, label: 'Secure Access' },
    { icon: Clock, label: '24/7 Support' },
  ];

  const socialLinks = [
    { type: 'Instagram', href: '#', label: 'Instagram' },
    { type: 'LinkedIn', href: '#', label: 'LinkedIn' },
    { type: 'Twitter', href: '#', label: 'Twitter' },
    { type: 'GitHub', href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-red/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-primary-red/20 rounded-lg">
                <Droplet className="h-6 w-6 text-primary-red" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Blood Finder
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Connecting blood donors with recipients across India. Making blood donation 
              accessible, secure, and efficient for healthcare professionals and patients alike.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {trustBadges.map((badge, index) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-white/5 rounded-full border border-white/10"
                >
                  <badge.icon className="h-3.5 w-3.5 text-primary-red" />
                  <span className="text-xs font-medium text-gray-300">{badge.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                >
                  <NavLink
                    to={link.path}
                    className="text-gray-400 hover:text-primary-red transition-colors duration-200 text-sm inline-block"
                  >
                    {link.name}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-4 text-white">Emergency Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary-red" />
                <span className="text-gray-400 text-sm">+91 1800-123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary-red" />
                <span className="text-gray-400 text-sm">emergency@bloodfinder.org</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-primary-red" />
                <span className="text-gray-400 text-sm">24/7 Emergency Response</span>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mt-6 p-4 bg-gradient-to-r from-primary-red/20 to-red-500/10 rounded-xl border border-primary-red/20"
            >
              <div className="flex items-center space-x-2 mb-2">
                <Heart className="h-5 w-5 text-primary-red" />
                <span className="font-medium text-white">Emergency Hotline</span>
              </div>
              <p className="text-gray-300 text-xs">
                Available 24/7 for urgent blood requests. Call now for immediate assistance.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4 text-white">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe for updates on blood drives, new features, and healthcare insights.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary-red transition-colors duration-200"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2.5 bg-primary-red text-white rounded-lg hover:bg-red-600 transition-colors duration-200 flex items-center justify-center"
              >
                <Send className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-medium mb-3 text-white">Follow Us</h4>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(239, 68, 68, 0.2)' }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2.5 bg-white/5 rounded-lg border border-white/10 text-gray-400 hover:text-primary-red transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <SocialIcon type={social.type} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Blood Finder. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-primary-red transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-red transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-red transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;