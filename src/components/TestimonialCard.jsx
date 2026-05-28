import { motion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';

const TestimonialCard = ({ testimonial }) => {
  const { name, location, message, rating, type, bloodGroup, avatar } = testimonial;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 transition-all duration-300"
    >
      <div className="flex flex-col items-start space-y-4">
        {/* Header with avatar and info */}
        <div className="flex items-start space-x-4 w-full">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <img
              src={avatar || 'https://via.placeholder.com/80'}
              alt={`${name}'s avatar`}
              className="w-16 h-16 rounded-full border-2 border-white/20 object-cover"
            />
          </div>
          {/* Info */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white">{name}</h3>
            <div className="flex items-center space-x-2 text-sm text-white/80 mt-1">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
            <div className="flex items-center space-x-3 mt-2">
              {type === 'donor' && (
                <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
                  Donor
                </span>
              )}
              {type === 'patient' && (
                <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
                  Patient
                </span>
              )}
              {bloodGroup && (
                <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
                  {bloodGroup}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Quotation mark */}
        <div className="text-6px text-red-500/20 self-start -mt-4">
          "
        </div>

        {/* Testimonial message */}
        <p className="text-white/90 leading-relaxed">
          {message}
        </p>

        {/* Rating */}
        <div className="flex items-center space-x-2 mt-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`h-5 w-5 ${star <= rating ? 'text-red-400' : 'text-white/50'}`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;