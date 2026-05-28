import { motion } from 'framer-motion';
import { Heart, MapPin } from 'lucide-react';

const EmergencyRequestCard = ({ request }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200"
  >
    <div className="flex items-center space-x-3">
      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
        request.urgent ? 'bg-red-50' : 'bg-gray-50'
      }`}>
        <Heart className={`h-5 w-5 ${request.urgent ? 'text-red-600' : 'text-gray-600'}`} />
      </div>
      <div>
        <p className="font-medium text-gray-900">Blood Type: {request.bloodType}</p>
        <div className="flex items-center space-x-1 text-sm text-gray-500">
          <MapPin className="h-3 w-3" />
          <span>{request.location}</span>
        </div>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-medium text-gray-900">{request.distance}</p>
      {request.urgent && (
        <span className="inline-block px-2 py-0.5 bg-red-100 text-red-600 text-xs rounded-full">
          Urgent
        </span>
      )}
    </div>
  </motion.div>
);

export default EmergencyRequestCard;